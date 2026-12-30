#!/usr/bin/env node
/**
 * CrossBox Growth Studio — Real Live Monitor, Official Benchmarks & Auto-Prompt Engine
 * ====================================================================================
 * Ejecutado automáticamente cada 6 horas por GitHub Actions ($0/mes) o bajo demanda.
 *
 * Sondea EN VIVO:
 *  1. GEO/SEO (robots.txt 4 bots IA, llms.txt spec llmstxt.org, sitemap.xml, /crossfit/blog, /crecer)
 *  2. Estándares técnicos oficiales (Schema.org JSON-LD, OpenGraph, name="twitter:card",
 *     web.dev TTFB <800ms, OWASP HSTS/XCTO/CSP, Lead Magnet .xlsx HTTP 200)
 *  3. Los 6 competidores reales en Ecuador (HTTP + SHA-256 diff + señales de precio)
 *  4. Calidad OSP + Promptfoo de todo el catálogo y del Daily Content Pack
 *  5. Genera el Auto-Prompt agéntico de remediación o expansión en `public/live-telemetry.json`
 */

import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  COMPETITOR_WATCH_TARGETS,
  auditContentPack,
  computeSystemHealthScore,
  evaluateGeoSeoProbe,
  evaluateTechnicalBenchmarks,
  generateRemediationAutoPrompt,
} from '../src/engine/auditEngine.js';
import {
  ECUADOR_TRENDS_RADAR,
  SEO_GUIDE_PRESETS,
  generate10OrganicAssets,
} from '../src/engine/studioEngine.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO_ROOT = path.resolve(__dirname, '..');
const OUTPUT_PATH = path.join(STUDIO_ROOT, 'public', 'live-telemetry.json');

const CROSSBOX_PAGES = [
  'https://crossbox.lat/',
  'https://crossbox.lat/crossfit',
  'https://crossbox.lat/crossfit/precios',
  'https://crossbox.lat/crossfit/blog',
  'https://crossbox.lat/crecer',
];

const EXCEL_LEAD_MAGNET_URL = 'https://crossbox.lat/recursos/calculadora-box-crossfit-ecuador.xlsx';

async function safeFetch(url, timeoutMs = 12000, { binary = false } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  const started = Date.now();
  try {
    const res = await fetch(url, {
      redirect: 'follow',
      signal: controller.signal,
      headers: {
        'user-agent': 'CrossBoxGrowthAuditor/1.1 (+https://lfarmas4.github.io/crossbox-growth-studio/)',
        accept: binary ? '*/*' : 'text/html,text/plain,application/xml,*/*',
      },
    });
    const buf = Buffer.from(await res.arrayBuffer());
    const text = binary ? '' : buf.toString('utf8');
    return {
      ok: res.ok,
      status: res.status,
      ms: Date.now() - started,
      bytes: buf.length,
      text,
      headers: {
        hsts: Boolean(res.headers.get('strict-transport-security')),
        xcto: String(res.headers.get('x-content-type-options') || '').toLowerCase() === 'nosniff',
        csp: Boolean(res.headers.get('content-security-policy')),
      },
      error: null,
    };
  } catch (err) {
    return {
      ok: false,
      status: 0,
      ms: Date.now() - started,
      bytes: 0,
      text: '',
      headers: { hsts: false, xcto: false, csp: false },
      error: err?.name === 'AbortError' ? 'timeout' : String(err?.message || err),
    };
  } finally {
    clearTimeout(timer);
  }
}

function extractTitle(html) {
  const m = String(html || '').match(/<title[^>]*>([^<]+)<\/title>/i);
  return m ? m[1].replace(/\s+/g, ' ').trim().slice(0, 140) : '';
}

function extractCanonical(html) {
  const m = String(html || '').match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i);
  return m ? m[1].trim() : '';
}

function extractPriceSignals(html) {
  const cleaned = String(html || '')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ');
  const matches = cleaned.match(/(?:US\$|\$|€)\s?\d{2,4}(?:[.,]\d{2})?/g) || [];
  return Array.from(new Set(matches)).slice(0, 6);
}

function hashText(text) {
  const normalized = String(text || '')
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 40000);
  return crypto.createHash('sha256').update(normalized).digest('hex').slice(0, 12);
}

function readPreviousTelemetry() {
  try {
    if (fs.existsSync(OUTPUT_PATH)) {
      return JSON.parse(fs.readFileSync(OUTPUT_PATH, 'utf8'));
    }
  } catch {
    // ignore corrupt previous file
  }
  return null;
}

export async function runLiveMonitorAndAudit({ writeFile = true } = {}) {
  const now = new Date();
  const prev = readPreviousTelemetry();
  const prevCompMap = new Map((prev?.competitors || []).map((c) => [c.id, c]));

  // 1. Live GEO, SEO, Schema, OpenGraph, Twitter Cards, OWASP & Lead Magnet probe on crossbox.lat
  const [robotsRes, llmsRes, sitemapRes, excelRes, ...pageResults] = await Promise.all([
    safeFetch('https://crossbox.lat/robots.txt'),
    safeFetch('https://crossbox.lat/llms.txt'),
    safeFetch('https://crossbox.lat/sitemap.xml'),
    safeFetch(EXCEL_LEAD_MAGNET_URL, 12000, { binary: true }),
    ...CROSSBOX_PAGES.map(async (url) => {
      const r = await safeFetch(url);
      const title = extractTitle(r.text);
      const canonical = extractCanonical(r.text);
      const hasSeoTitle = url.includes('/crossfit/blog')
        ? /blog|gu[ií]as|alternativas|comparativa/i.test(title)
        : url.endsWith('/crecer')
          ? /gratis|m[oó]dulo|crecer|\$0/i.test(title)
          : title.length > 10;
      const ldJsonCount = (r.text.match(/application\/ld\+json/gi) || []).length;
      return {
        url,
        status: r.status,
        ms: r.ms,
        bytes: r.bytes,
        title,
        canonical,
        hasSeoTitle,
        ldJsonCount,
        ogTitle: /property=["']og:title["']/i.test(r.text),
        ogImage: /property=["']og:image["']/i.test(r.text),
        twitterCardName: /name=["']twitter:card["']/i.test(r.text),
        hsts: r.headers.hsts,
        xcto: r.headers.xcto,
        csp: r.headers.csp,
        error: r.error,
      };
    }),
  ]);

  const geoAudit = evaluateGeoSeoProbe({
    robotsTxt: robotsRes.text,
    llmsTxt: llmsRes.text,
    sitemapXml: sitemapRes.text,
    pages: pageResults,
  });

  const technicalBenchmarks = evaluateTechnicalBenchmarks({
    pages: pageResults,
    excelAsset: { url: EXCEL_LEAD_MAGNET_URL, ok: excelRes.ok, status: excelRes.status, bytes: excelRes.bytes },
  });

  // 2. Live Competitor Watch (real HTTP + SHA-256 diff vs previous run)
  const competitors = await Promise.all(
    COMPETITOR_WATCH_TARGETS.map(async (target) => {
      const r = await safeFetch(target.url, 12000);
      const sha = r.ok ? hashText(r.text) : null;
      const prevEntry = prevCompMap.get(target.id);
      const changed = Boolean(sha && prevEntry?.sha && prevEntry.sha !== sha);
      return {
        id: target.id,
        name: target.name,
        url: target.url,
        baselineUsd: target.baselineUsd,
        status: r.status,
        reachable: r.status >= 200 && r.status < 400,
        ms: r.ms,
        title: extractTitle(r.text),
        priceSignals: r.ok ? extractPriceSignals(r.text) : [],
        sha,
        changedSinceLastRun: changed,
        error: r.error,
      };
    })
  );

  // 3. Daily Content Pack generation + OSP/Promptfoo Active Quality Audit
  const dayOfYear = Math.floor((now - new Date(now.getUTCFullYear(), 0, 0)) / 86400000);
  const preset = SEO_GUIDE_PRESETS[dayOfYear % SEO_GUIDE_PRESETS.length];
  const trend = ECUADOR_TRENDS_RADAR[dayOfYear % ECUADOR_TRENDS_RADAR.length];

  const dailyPack = generate10OrganicAssets({
    topic: preset.title,
    summary: preset.summary,
    targetPath: preset.path,
    bullets: preset.bullets,
    faq: preset.faq,
  });
  const dailyAudit = auditContentPack(dailyPack);

  const catalogAudits = SEO_GUIDE_PRESETS.map((g) => {
    const pack = generate10OrganicAssets({
      topic: g.title,
      summary: g.summary,
      targetPath: g.path,
      bullets: g.bullets,
      faq: g.faq,
    });
    const res = auditContentPack(pack);
    return { slug: g.slug, title: g.title, score: res.score, verdict: res.verdict, fixes: res.fixes };
  });

  const avgContentScore = Math.round(
    catalogAudits.reduce((sum, a) => sum + a.score, 0) / Math.max(1, catalogAudits.length)
  );

  // 4. Overall system health + real actionable alerts + Auto-Prompt de Remediación
  const reachableCount = competitors.filter((c) => c.reachable).length;
  const health = computeSystemHealthScore({
    geoScore: geoAudit.score,
    techScore: technicalBenchmarks.score,
    contentScore: avgContentScore,
    competitorsReachable: reachableCount,
    competitorsTotal: competitors.length,
    ageHours: 0,
  });

  const alerts = [];
  geoAudit.checks
    .filter((c) => !c.passed)
    .forEach((c) => alerts.push({ severity: 'warn', area: 'GEO/SEO', code: c.code, message: `${c.label} — ${c.detail}` }));
  technicalBenchmarks.checks
    .filter((c) => !c.passed)
    .forEach((c) => alerts.push({ severity: 'warn', area: 'Estándares Oficiales', code: c.code, message: `${c.label} — ${c.detail}` }));
  dailyAudit.fixes.forEach((fix) =>
    alerts.push({ severity: 'warn', area: 'Contenido OSP', code: 'CONTENT', message: fix })
  );
  competitors
    .filter((c) => c.changedSinceLastRun)
    .forEach((c) =>
      alerts.push({
        severity: 'info',
        area: 'Competencia',
        code: 'DIFF',
        message: `${c.name} cambió contenido/precios en ${c.url} (nuevo hash ${c.sha}).`,
      })
    );
  competitors
    .filter((c) => !c.reachable)
    .forEach((c) =>
      alerts.push({
        severity: 'info',
        area: 'Competencia',
        code: 'FETCH',
        message: `${c.name} devolvió HTTP ${c.status || 'ERR'} (${c.error || 'bloqueo anti-bot'}).`,
      })
    );

  const report = {
    schemaVersion: '1.1.0',
    generatedAt: now.toISOString(),
    generatedAtEcuador: now.toLocaleString('es-EC', { timeZone: 'America/Guayaquil' }),
    runner: process.env.GITHUB_ACTIONS === 'true' ? 'github-actions-cron' : 'local-auditor-cli',
    runId: process.env.GITHUB_RUN_ID || null,
    health,
    geoSeo: {
      ...geoAudit,
      robotsBytes: robotsRes.bytes,
      llmsBytes: llmsRes.bytes,
      sitemapBytes: sitemapRes.bytes,
      pages: pageResults,
    },
    technicalBenchmarks,
    competitors,
    dailyCreation: {
      dateUtc: now.toISOString().slice(0, 10),
      sourcePresetSlug: preset.slug,
      sourcePresetTitle: preset.title,
      trendSpotlight: trend,
      audit: dailyAudit,
      pack: dailyPack,
    },
    catalogQuality: {
      averageScore: avgContentScore,
      allPassed: catalogAudits.every((a) => a.verdict === 'PASS'),
      items: catalogAudits,
    },
    alerts,
    history: [
      {
        at: now.toISOString(),
        overall: health.overall,
        geoScore: geoAudit.score,
        techScore: technicalBenchmarks.score,
        contentScore: avgContentScore,
        competitorsReachable: reachableCount,
        runner: process.env.GITHUB_ACTIONS === 'true' ? 'github-actions-cron' : 'local-auditor-cli',
      },
      ...(Array.isArray(prev?.history) ? prev.history : []),
    ].slice(0, 20),
  };

  report.autoPrompt = generateRemediationAutoPrompt(report);

  if (writeFile) {
    fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
    fs.writeFileSync(OUTPUT_PATH, `${JSON.stringify(report, null, 2)}\n`, 'utf8');
  }

  return report;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const report = await runLiveMonitorAndAudit({ writeFile: true });
  console.log(
    JSON.stringify(
      {
        ok: true,
        generatedAt: report.generatedAt,
        overallHealth: report.health,
        geoScore: report.geoSeo.score,
        techScore: report.technicalBenchmarks.score,
        dailyContentScore: report.dailyCreation.audit.score,
        competitorsReachable: report.competitors.filter((c) => c.reachable).length,
        alertsCount: report.alerts.length,
        autoPromptMode: report.autoPrompt.mode,
        outputPath: OUTPUT_PATH,
      },
      null,
      2
    )
  );
  if (report.dailyCreation.audit.verdict === 'FAIL') {
    console.error('QUALITY GATE FAILED: daily content audit verdict is FAIL.');
    process.exit(1);
  }
}
