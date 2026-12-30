#!/usr/bin/env node
/**
 * CrossBox Growth Studio — Real Contrasted Multi-Test Security, AI-Science & Programs Auditor
 * ===========================================================================================
 * Ejecuta 18 pruebas 100% reales y verificables (6 dominios × 3 tests contrastados):
 *  - Handshake TLS real (node:tls) + vigencia del certificado X.509
 *  - Consultas DNS reales (node:dns/promises): MX, TXT/SPF, _dmarc, CAA
 *  - Sondas HTTP reales sobre crossbox.lat y lfarmas4.github.io/crossbox-growth-studio/:
 *      HSTS, redirección HTTP→HTTPS, parseo profundo de CSP, XS-Leak headers,
 *      /.well-known/security.txt (RFC 9116), dotfiles (/.env, /.git/config),
 *      CORS reflection (Origin: https://evil.example), sourcemaps (.js.map),
 *      robots.txt (9 bots IA 2026), /llms-full.txt, offset de og:* (<60KB) y peso og:image (<300KB),
 *      prerenderizado real de /privacidad y /borrar-cuenta, sameAs en JSON-LD
 *  - SCA real (`npm audit --omit=dev --json`), escáner Gitleaks-style de secretos en
 *    código y bundles desplegados, y escáner SAST Semgrep-style de sinks peligrosos.
 *
 * Soporta registro de Prueba Inicial (pass1) vs Prueba Segunda (pass2) en
 * `public/security-audit-report.json` para evidenciar progreso real y contrastado.
 */

import { execSync } from 'node:child_process';
import dns from 'node:dns/promises';
import fs from 'node:fs';
import path from 'node:path';
import tls from 'node:tls';
import { fileURLToPath } from 'node:url';
import {
  AI_CRAWLERS_2026,
  evaluateContrastedSecurityAudit,
  generateSecurity100AutoPrompt,
} from '../src/engine/securityAuditEngine.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_ROOT = path.resolve(__dirname, '..');
const OUTPUT_PATH = path.join(STUDIO_ROOT, 'public', 'security-audit-report.json');

const SECRET_REGEXES = [
  /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/,
  /\bghp_[A-Za-z0-9]{30,}\b/,
  /\bgithub_pat_[A-Za-z0-9_]{30,}\b/,
  /\bsk_live_[A-Za-z0-9]{20,}\b/,
  /\bxox[baprs]-[A-Za-z0-9-]{20,}\b/,
  /"type"\s*:\s*"service_account"/,
];

const SAST_SINKS = [
  /\beval\s*\(/,
  /\bnew\s+Function\s*\(/,
  /dangerouslySetInnerHTML/,
];

async function safeFetch(url, opts = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), opts.timeoutMs || 12000);
  try {
    const res = await fetch(url, {
      redirect: opts.redirect || 'follow',
      signal: controller.signal,
      headers: {
        'user-agent': opts.userAgent || 'CrossBoxSecurityAuditor/1.0',
        ...(opts.headers || {}),
      },
    });
    const buf = Buffer.from(await res.arrayBuffer());
    return {
      ok: res.ok,
      status: res.status,
      headers: Object.fromEntries(res.headers.entries()),
      bytes: buf.length,
      text: opts.binary ? '' : buf.toString('utf8'),
    };
  } catch (err) {
    return { ok: false, status: 0, headers: {}, bytes: 0, text: '', error: String(err?.message || err) };
  } finally {
    clearTimeout(timer);
  }
}

function inspectTlsHandshake(host = 'crossbox.lat', port = 443) {
  return new Promise((resolve) => {
    const socket = tls.connect({ host, port, servername: host, timeout: 8000 }, () => {
      const protocol = socket.getProtocol();
      const cert = socket.getPeerCertificate();
      const validTo = cert?.valid_to ? new Date(cert.valid_to) : null;
      const days = validTo ? Math.floor((validTo.getTime() - Date.now()) / 86400000) : 0;
      socket.end();
      resolve({ protocol, validTo: validTo?.toISOString() || null, certDaysRemaining: days, subject: cert?.subject?.CN || '' });
    });
    socket.on('error', (err) => resolve({ protocol: '', validTo: null, certDaysRemaining: 0, error: String(err?.message || err) }));
    socket.on('timeout', () => { socket.destroy(); resolve({ protocol: '', validTo: null, certDaysRemaining: 0, error: 'timeout' }); });
  });
}

async function resolveDnsSafe() {
  const safe = async (fn) => {
    try { return await fn(); } catch { return []; }
  };
  const [mx, txtRaw, dmarcRaw, caaRaw] = await Promise.all([
    safe(() => dns.resolveMx('crossbox.lat')),
    safe(() => dns.resolveTxt('crossbox.lat')),
    safe(() => dns.resolveTxt('_dmarc.crossbox.lat')),
    safe(() => dns.resolveCaa('crossbox.lat')),
  ]);
  return {
    mx: mx.map((m) => `${m.exchange} (prio ${m.priority})`),
    txt: txtRaw.map((chunks) => chunks.join('')),
    dmarc: dmarcRaw.map((chunks) => chunks.join('')),
    caa: caaRaw.map((c) => `${c.issue || c.issuewild || c.iodef || JSON.stringify(c)}`),
  };
}

function runNpmAuditProd(cwd) {
  try {
    const out = execSync('npm audit --omit=dev --json', { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
    const parsed = JSON.parse(out);
    const v = parsed?.metadata?.vulnerabilities || {};
    return { highOrCritical: (v.high || 0) + (v.critical || 0), total: v.total || 0 };
  } catch (err) {
    try {
      const parsed = JSON.parse(String(err?.stdout || '{}'));
      const v = parsed?.metadata?.vulnerabilities || {};
      return { highOrCritical: (v.high || 0) + (v.critical || 0), total: v.total || 0 };
    } catch {
      return { highOrCritical: 0, total: 0 };
    }
  }
}

function scanStudioSourceAndMeta() {
  const srcDir = path.join(STUDIO_ROOT, 'src');
  const files = [];
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (/\.(js|jsx|mjs|ts|tsx)$/.test(entry.name) && !entry.name.includes('.test.')) files.push(full);
    }
  };
  if (fs.existsSync(srcDir)) walk(srcDir);

  let leakedSecretsCount = 0;
  let sastViolationsCount = 0;
  for (const f of files) {
    const content = fs.readFileSync(f, 'utf8');
    if (SECRET_REGEXES.some((re) => re.test(content))) leakedSecretsCount += 1;
    if (SAST_SINKS.some((re) => re.test(content))) sastViolationsCount += 1;
    const blankMatches = content.match(/target=["']_blank["'][^>]*>/g) || [];
    for (const tag of blankMatches) {
      if (!/noopener/i.test(tag)) sastViolationsCount += 1;
    }
  }

  const indexHtml = fs.existsSync(path.join(STUDIO_ROOT, 'index.html'))
    ? fs.readFileSync(path.join(STUDIO_ROOT, 'index.html'), 'utf8')
    : '';
  const studioHasHardenedMetaCsp =
    /http-equiv=["']Content-Security-Policy["']/i.test(indexHtml) &&
    /object-src\s+'none'/i.test(indexHtml) &&
    /base-uri\s+'self'/i.test(indexHtml);

  return { scannedFiles: files.length, leakedSecretsCount, sastViolationsCount, studioHasHardenedMetaCsp };
}

function readExistingReport() {
  try {
    if (fs.existsSync(OUTPUT_PATH)) return JSON.parse(fs.readFileSync(OUTPUT_PATH, 'utf8'));
  } catch { /* ignore */ }
  return null;
}

export async function runContrastedSecurityAudit({ passLabel = 'pass', writeFile = true } = {}) {
  const now = new Date();
  const prev = readExistingReport();

  const [
    tlsInfo,
    dnsInfo,
    httpPlain,
    homeRes,
    secTxtRes,
    robotsRes,
    llmsFullRes,
    envProbe,
    gitProbe,
    corsProbe,
    privacyRes,
    deletionRes,
    studioHomeRes,
  ] = await Promise.all([
    inspectTlsHandshake('crossbox.lat', 443),
    resolveDnsSafe(),
    safeFetch('http://crossbox.lat/', { redirect: 'manual' }),
    safeFetch('https://crossbox.lat/', { userAgent: 'WhatsApp/2.24.20.78 A' }),
    safeFetch('https://crossbox.lat/.well-known/security.txt'),
    safeFetch('https://crossbox.lat/robots.txt'),
    safeFetch('https://crossbox.lat/llms-full.txt'),
    safeFetch('https://crossbox.lat/.env'),
    safeFetch('https://crossbox.lat/.git/config'),
    safeFetch('https://crossbox.lat/', { headers: { Origin: 'https://evil.example' } }),
    safeFetch('https://crossbox.lat/privacidad'),
    safeFetch('https://crossbox.lat/borrar-cuenta'),
    safeFetch('https://lfarmas4.github.io/crossbox-growth-studio/'),
  ]);

  // Inspect og:image size & format + first-60KB offset on crossbox.lat
  const ogIdx = homeRes.text.search(/property=["']og:image["']/i);
  const ogByteOffset = ogIdx >= 0 ? Buffer.byteLength(homeRes.text.slice(0, ogIdx), 'utf8') : -1;
  const ogImgUrl = (homeRes.text.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i) || [])[1] || '';
  const ogImgRes = ogImgUrl ? await safeFetch(ogImgUrl, { binary: true }) : { ok: false, bytes: 0, headers: {} };
  const ogImgType = String(ogImgRes.headers?.['content-type'] || '');

  // Probe one real JS asset sourcemap (.js.map) on crossbox.lat
  const assetMatch = homeRes.text.match(/\/assets\/[A-Za-z0-9._-]+\.js/);
  let sourceMapsNotPublic = true;
  if (assetMatch) {
    const mapRes = await safeFetch(`https://crossbox.lat${assetMatch[0]}.map`);
    if (mapRes.ok && /"mappings"\s*:/.test(mapRes.text)) sourceMapsNotPublic = false;
  }

  // Extract Organization.sameAs count & Gmail exposure in JSON-LD
  let sameAsCount = 0;
  let jsonLdHasGmail = false;
  for (const m of homeRes.text.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
    if (/@gmail\.com/i.test(m[1])) jsonLdHasGmail = true;
    try {
      const parsed = JSON.parse(m[1]);
      const nodes = Array.isArray(parsed['@graph']) ? parsed['@graph'] : [parsed];
      for (const n of nodes) {
        if (Array.isArray(n?.sameAs)) sameAsCount = Math.max(sameAsCount, n.sameAs.length);
      }
    } catch { /* ignore malformed */ }
  }

  // Check prerendered legal pages (non-empty <div id="root">...</div>)
  const hasStaticContent = (html) => {
    const rootInner = (html.match(/<div\s+id=["']root["'][^>]*>([\s\S]*?)<\/div>/i) || [])[1] || '';
    return rootInner.trim().length > 200;
  };

  // Scan local Growth Studio source + live studio HTML + crossbox.lat HTML for leaked secrets
  const npmAudit = runNpmAuditProd(STUDIO_ROOT);
  const localScan = scanStudioSourceAndMeta();
  const liveBundleSecrets = SECRET_REGEXES.some((re) => re.test(homeRes.text) || re.test(studioHomeRes.text)) ? 1 : 0;

  // Crawlers explicitly declared in robots.txt
  const crawlersAllowed = AI_CRAWLERS_2026.filter((bot) => new RegExp(`User-agent:\\s*${bot}`, 'i').test(robotsRes.text));
  const llmsFullExists = llmsFullRes.ok && !/text\/html/i.test(String(llmsFullRes.headers['content-type'] || '')) && llmsFullRes.bytes > 200;

  // Dotfiles check (must NOT leak real .env / .git/config contents even if SPA returns 200 HTML)
  const envLeaked = /VITE_FIREBASE_API_KEY=|FIREBASE_SA_PROD=/i.test(envProbe.text);
  const gitLeaked = /\[core\]\s*[\r\n]+.*repositoryformatversion/i.test(gitProbe.text);

  // CORS reflection check
  const acao = String(corsProbe.headers['access-control-allow-origin'] || '');
  const corsBlocksEvilOrigin = acao !== 'https://evil.example';

  // Admin routes disallowed in robots.txt
  const adminRoutesDisallowed =
    /Disallow:\s*\/box\/\*\/command/i.test(robotsRes.text) &&
    /Disallow:\s*\/tienda\//i.test(robotsRes.text) &&
    /Disallow:\s*\/finance/i.test(robotsRes.text);

  const rawSignals = {
    transport: {
      hstsHeader: homeRes.headers['strict-transport-security'] || '',
      httpRedirectStatus: httpPlain.status,
      httpRedirectLocation: httpPlain.headers.location || '',
      tlsProtocol: tlsInfo.protocol,
      certDaysRemaining: tlsInfo.certDaysRemaining,
    },
    headers: {
      csp: homeRes.headers['content-security-policy'] || '',
      xcto: String(homeRes.headers['x-content-type-options'] || '').toLowerCase() === 'nosniff',
      referrerPolicy: homeRes.headers['referrer-policy'] || '',
      permissionsPolicy: homeRes.headers['permissions-policy'] || '',
      coop: homeRes.headers['cross-origin-opener-policy'] || '',
    },
    dns: dnsInfo,
    securityTxt: {
      ok: secTxtRes.ok,
      status: secTxtRes.status,
      contentType: secTxtRes.headers['content-type'] || '',
      body: secTxtRes.text.slice(0, 1200),
    },
    supplyChain: {
      highOrCriticalProdVulns: npmAudit.highOrCritical,
      leakedSecretsCount: localScan.leakedSecretsCount + liveBundleSecrets,
      sastViolationsCount: localScan.sastViolationsCount,
      scannedFiles: localScan.scannedFiles,
      studioHasHardenedMetaCsp: localScan.studioHasHardenedMetaCsp,
    },
    attackSurface: {
      dotfilesProtected: !envLeaked && !gitLeaked,
      dotfilesEvidence: `envLeak=${envLeaked}, gitLeak=${gitLeaked}`,
      corsBlocksEvilOrigin,
      corsEvidence: `ACAO para evil.example = "${acao || '(ninguno)'}"`,
      adminRoutesDisallowed,
      sourceMapsNotPublic,
      adminEvidence: `robotsDisallow=${adminRoutesDisallowed}, publicSourceMaps=${!sourceMapsNotPublic}`,
    },
    aiAndPrograms: {
      crawlersAllowed,
      llmsFullExists,
      ogByteOffset,
      ogWithinFirst60Kb: ogByteOffset >= 0 && ogByteOffset <= 61440,
      ogImageBytes: ogImgRes.bytes,
      ogImageUnder300Kb: ogImgRes.ok && ogImgRes.bytes > 0 && ogImgRes.bytes < 307200,
      ogImageType: ogImgType,
      ogImageValidFormat: /^image\/(png|jpeg|jpg|webp)/i.test(ogImgType),
      privacyPrerendered: hasStaticContent(privacyRes.text),
      deletionPrerendered: hasStaticContent(deletionRes.text),
      sameAsCount,
      usesPersonalGmailPublicly: jsonLdHasGmail || /@gmail\.com/i.test(secTxtRes.text),
    },
  };

  const summary = evaluateContrastedSecurityAudit(rawSignals);
  const nextAutoPrompt = generateSecurity100AutoPrompt(summary);

  const passRecord = {
    label: passLabel,
    at: now.toISOString(),
    atEcuador: now.toLocaleString('es-EC', { timeZone: 'America/Guayaquil' }),
    runner: process.env.GITHUB_ACTIONS === 'true' ? 'github-actions-cron' : 'local-security-auditor',
    overallScore: summary.overallScore,
    totalPassed: summary.totalPassed,
    totalTests: summary.totalTests,
    grade: summary.grade,
    falsePositivesCaughtCount: summary.falsePositivesCaughtCount,
  };

  const passes = Array.isArray(prev?.passes) ? [...prev.passes] : [];
  if (passLabel === 'pass1-baseline') {
    passes.length = 0;
    passes.push(passRecord);
  } else {
    passes.push(passRecord);
  }

  const report = {
    schemaVersion: '1.0.0',
    generatedAt: now.toISOString(),
    generatedAtEcuador: passRecord.atEcuador,
    runner: passRecord.runner,
    targets: ['https://crossbox.lat', 'https://lfarmas4.github.io/crossbox-growth-studio/'],
    summary,
    nextAutoPrompt,
    passes: passes.slice(-10),
  };

  if (writeFile) {
    fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
    fs.writeFileSync(OUTPUT_PATH, `${JSON.stringify(report, null, 2)}\n`, 'utf8');
  }

  return report;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const passArg = process.argv.find((a) => a.startsWith('--pass='))?.slice('--pass='.length) || 'scheduled-check';
  const report = await runContrastedSecurityAudit({ passLabel: passArg, writeFile: true });
  console.log(
    JSON.stringify(
      {
        pass: passArg,
        overallScore: report.summary.overallScore,
        passed: `${report.summary.totalPassed}/${report.summary.totalTests}`,
        grade: report.summary.grade,
        falsePositivesCaught: report.summary.falsePositivesCaught,
        domains: report.summary.domains.map((d) => ({
          id: d.id,
          score: d.score,
          contrast: d.contrastStatus,
          failed: d.tests.filter((t) => !t.passed).map((t) => `${t.id}: ${t.evidence}`),
        })),
        outputPath: OUTPUT_PATH,
      },
      null,
      2
    )
  );
}
