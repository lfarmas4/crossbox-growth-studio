#!/usr/bin/env node
/**
 * CrossBox Growth Studio — Real Live Monitor, Content Factory & Quality Auditor
 * =============================================================================
 * Ejecutado automáticamente cada 6 horas por GitHub Actions ($0/mes) o bajo
 * demanda desde local / servidor MCP.
 *
 * Qué hace DE VERDAD (cero datos inventados):
 *  1. Sondea en vivo https://crossbox.lat (robots.txt, llms.txt, sitemap.xml,
 *     /crossfit, /crossfit/precios, /crossfit/blog, /crecer) y mide salud GEO/SEO.
 *  2. Sondea en vivo los 6 competidores reales en Ecuador (Wodify, BoxMagic,
 *     CrossHero, AimHarder, Fitco, Ficha Fit), calcula SHA-256 y detecta cambios
 *     respecto a la corrida anterior (`public/live-telemetry.json`).
 *  3. Genera el Daily Organic Content Pack del día (rotando guías/tendencias EC)
 *     y lo somete al Auditor OSP + Promptfoo Quality Gate (score 0-100).
 *  4. Escribe `public/live-telemetry.json` con toda la evidencia real para que
 *     la pestaña "📡 Monitor & Auditoría" en GitHub Pages y el servidor MCP lo
 *     vigilen en tiempo real.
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

async function safeFetch(url, timeoutMs = 12000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  const started = Date.now();
  try {
    const res = await fetch(url, {
      redirect: 'follow',
      signal: controller.signal,
      headers: {
        'user-agent': 'CrossBoxGrowthAuditor/1.0 (+https://lfarmas4.github.io/crossbox-growth-studio/)',
        accept: 'text/html,text/plain,application/xml,*/*',
      },
    });
    const text = await res.text();
    return {
      ok: res.ok,
      status: res.status,
      ms: Date.now() - started,
      bytes: Buffer.byteLength(text, 'utf8'),
      text,
      error: null,
    };
  } catch (err) {
    return {
      ok: false,
      status: 0,
      ms: Date.now() - started,
      bytes: 0,
      text: '',
      error: err?.name === 'AbortError' ? 'timeout' : String(err?.message || err),
    };
  } finally {
    clearTimeout(timer);
  }
}

function extractTitle(html) {
  const m = String(html || '').match(/<title[^>]*>([^<]+)<\/title>/i);
  return m ? m[1].replace(/\s+/g, ' ').trim().slice(0, 120) : '';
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

  // 1. Live GEO & SEO probe on crossbox.lat
  const [robotsRes, llmsRes, sitemapRes, ...pageResults] = await Promise.all([
    safeFetch('https://crossbox.lat/robots.txt'),
    safeFetch('https://crossbox.lat/llms.txt'),
    safeFetch('https://crossbox.lat/sitemap.xml'),
    ...CROSSBOX_PAGES.map(async (url) => {
      const r = await safeFetch(url);
      const title = extractTitle(r.text);
      const hasSeoTitle = url.includes('/crossfit/blog')
        ? /blog|gu[ií]as|alternativas|comparativa/i.test(title)
        : title.length > 10;
      return {
        url,
        status: r.status,
        ms: r.ms,
        bytes: r.bytes,
        title,
        hasSeoTitle,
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

  // Also audit every SEO preset in the studio to ensure 0 silent regressions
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

  // 4. Overall system health + real actionable alerts
  const reachableCount = competitors.filter((c) => c.reachable).length;
  const health = computeSystemHealthScore({
    geoScore: geoAudit.score,
    contentScore: avgContentScore,
    competitorsReachable: reachableCount,
    competitorsTotal: competitors.length,
    ageHours: 0,
  });

  const alerts = [];
  geoAudit.checks
    .filter((c) => !c.passed)
    .forEach((c) => alerts.push({ severity: 'warn', area: 'GEO/SEO', code: c.code, message: `${c.label} — ${c.detail}` }));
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
    schemaVersion: '1.0.0',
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
        contentScore: avgContentScore,
        competitorsReachable: reachableCount,
        runner: process.env.GITHUB_ACTIONS === 'true' ? 'github-actions-cron' : 'local-auditor-cli',
      },
      ...(Array.isArray(prev?.history) ? prev.history : []),
    ].slice(0, 20),
  };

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
        dailyContentScore: report.dailyCreation.audit.score,
        dailyContentVerdict: report.dailyCreation.audit.verdict,
        competitorsReachable: report.competitors.filter((c) => c.reachable).length,
        alertsCount: report.alerts.length,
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
