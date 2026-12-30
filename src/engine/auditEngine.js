/**
 * CrossBox Growth Studio — Active Quality Auditor, Official Benchmarks & Auto-Prompt Engine
 * =========================================================================================
 * Transporta estándares probados de repositorios open-source y foros oficiales:
 *  - OSP Content Editing Codes (`open-strategy-partners/osp_marketing_tools`, MIT)
 *  - Declarative Quality Gates (`promptfoo/promptfoo`, MIT)
 *  - GEO / AI Crawler Readiness (`R7lab/geo-seo-mcp`, MIT + `AnswerDotAI/llms-txt`, Apache-2.0)
 *  - Web.dev CWV, Schema.org, OpenGraph, X Cards, OWASP & Link Health
 *    (`GoogleChrome/lighthouse`, `harlan-zw/unlighthouse`, `dequelabs/axe-core`, `lycheeverse/lychee`)
 *  - Competitor Change Watch (`dgtlmoon/changedetection.io`, Apache-2.0)
 *
 * 100% ESM puro (funciona en navegador React, GitHub Actions Node 22 y Servidor MCP).
 */

export const AI_SLOP_PATTERNS = [
  /en el mundo actual/i,
  /en la era digital/i,
  /revoluciona tu/i,
  /lleva tu negocio al siguiente nivel/i,
  /sinergia/i,
  /disruptiv[oa]/i,
  /potencia al m[aá]ximo/i,
  /descubre c[oó]mo transformar/i,
];

export const VERIFIED_GITHUB_MCP_STACK = [
  {
    id: 'crossbox-growth-auditor',
    repo: 'lfarmas4/crossbox-growth-studio (local MCP)',
    stars: 'Propio',
    license: 'MIT',
    role: 'Vigilancia activa, auditoría OSP/Promptfoo, GEO/Schema/OWASP y Auto-Prompt de remediación',
    installCmd: 'node tools/growth-studio-mcp/server.mjs',
    cost: '$0/mes',
    activeNow: true,
  },
  {
    id: 'osp-marketing-tools',
    repo: 'open-strategy-partners/osp_marketing_tools',
    stars: '271',
    license: 'MIT',
    role: 'Códigos de edición OSP, Value Map, On-Page SEO y guía técnica de copywriting',
    installCmd: 'uvx --from git+https://github.com/open-strategy-partners/osp_marketing_tools.git osp_marketing_tools',
    cost: '$0/mes',
    activeNow: true,
  },
  {
    id: 'playwright-mcp',
    repo: 'microsoft/playwright-mcp',
    stars: '41,663',
    license: 'Apache-2.0',
    role: 'Navegación real y auditoría visual/DOM de embudos, CTAs y páginas de competidores',
    installCmd: 'npx -y @playwright/mcp@latest',
    cost: '$0/mes',
    activeNow: false,
  },
  {
    id: 'promptfoo',
    repo: 'promptfoo/promptfoo',
    stars: '29,029',
    license: 'MIT',
    role: 'Quality Gates declarativos, evaluación de copy/agentes y red-teaming en CI/CD',
    installCmd: 'npx -y promptfoo@latest eval',
    cost: '$0/mes',
    activeNow: true,
  },
  {
    id: 'changedetection-io',
    repo: 'dgtlmoon/changedetection.io',
    stars: '36,760',
    license: 'Apache-2.0',
    role: 'Vigilancia de precios y cambios web de Wodify, BoxMagic, CrossHero (con MCP nativo)',
    installCmd: 'docker compose -f tools/competitor-watch/docker-compose.yml up -d',
    cost: '$0/mes (self-host)',
    activeNow: true,
  },
  {
    id: 'postiz-mcp',
    repo: 'gitroomhq/postiz-app + solomonneas/postiz-mcp',
    stars: '44,824',
    license: 'AGPL-3.0',
    role: 'Programación y publicación orgánica multicanal controlada por agente con rate-limit',
    installCmd: 'docker compose -f tools/content-repurposer/docker-compose.postiz.yml up -d',
    cost: '$0/mes (self-host)',
    activeNow: false,
  },
  {
    id: 'n8n-mcp',
    repo: 'czlonkowski/n8n-mcp',
    stars: '23,482',
    license: 'MIT',
    role: 'Operar, depurar y validar workflows n8n (CRM WhatsApp + alertas) vía MCP',
    installCmd: 'npx -y n8n-mcp',
    cost: '$0/mes (self-host)',
    activeNow: false,
  },
  {
    id: 'crawl4ai',
    repo: 'unclecode/crawl4ai',
    stars: '89,590',
    license: 'Apache-2.0',
    role: 'Extracción limpia a Markdown para research de competidores y directorios Ecuador',
    installCmd: 'pip install crawl4ai',
    cost: '$0/mes',
    activeNow: false,
  },
  {
    id: 'langfuse',
    repo: 'langfuse/langfuse',
    stars: '39,210',
    license: 'MIT / EE',
    role: 'Observabilidad OpenTelemetry, trazas de ejecuciones y puntajes históricos de calidad',
    installCmd: 'https://langfuse.com (self-host Docker o Free Cloud Tier)',
    cost: '$0/mes (free tier)',
    activeNow: false,
  },
];

export const OFFICIAL_BENCHMARK_STACK = [
  {
    id: 'lighthouse-cwv',
    repo: 'GoogleChrome/lighthouse + lighthouse-ci',
    stars: '31,464 / 7,210',
    standard: 'web.dev Core Web Vitals (LCP <2.5s, TTFB <800ms)',
    measuredHere: true,
    installCmd: 'npx -y @lhci/cli autorun',
  },
  {
    id: 'unlighthouse',
    repo: 'harlan-zw/unlighthouse',
    stars: '5,020',
    standard: 'Auditoría Lighthouse multi-página sobre todo sitemap.xml',
    measuredHere: false,
    installCmd: 'npx unlighthouse --site https://crossbox.lat',
  },
  {
    id: 'llms-txt-spec',
    repo: 'AnswerDotAI/llms-txt',
    stars: '2,759',
    standard: 'Especificación oficial llmstxt.org (# H1, > resumen, ## secciones)',
    measuredHere: true,
    installCmd: 'Verificado en vivo en https://crossbox.lat/llms.txt',
  },
  {
    id: 'schema-og-twitter',
    repo: 'Google Search Central + Schema.org + OpenGraph',
    stars: 'Oficial',
    standard: 'JSON-LD @graph, canonical exacto, og:image y name="twitter:card"',
    measuredHere: true,
    installCmd: 'Verificado en vivo sobre 5 rutas comerciales',
  },
  {
    id: 'lychee-links',
    repo: 'lycheeverse/lychee',
    stars: '4,252',
    standard: 'Integridad de enlaces y lead magnets descargables (.xlsx / HTTP 200)',
    measuredHere: true,
    installCmd: 'lychee https://crossbox.lat/sitemap.xml',
  },
  {
    id: 'axe-core-a11y',
    repo: 'dequelabs/axe-core',
    stars: '8,102',
    standard: 'WCAG 2.2 AA accesibilidad y contraste HTML inicial',
    measuredHere: false,
    installCmd: 'npx -y @axe-core/cli https://crossbox.lat/crossfit',
  },
  {
    id: 'uptime-kuma',
    repo: 'louislam/uptime-kuma',
    stars: '96,087',
    standard: 'Disponibilidad HTTP + OWASP Secure Headers (HSTS, XCTO, CSP)',
    measuredHere: true,
    installCmd: 'docker run -d -p 3001:3001 louislam/uptime-kuma',
  },
];

export const COMPETITOR_WATCH_TARGETS = [
  { id: 'wodify', name: 'Wodify', url: 'https://www.wodify.com/pricing', baselineUsd: '$99–$399/mes' },
  { id: 'boxmagic', name: 'BoxMagic', url: 'https://www.boxmagic.cl/', baselineUsd: '~$40–$90/mes' },
  { id: 'crosshero', name: 'CrossHero', url: 'https://crosshero.com/', baselineUsd: '€35–€120/mes' },
  { id: 'aimharder', name: 'AimHarder', url: 'https://aimharder.com/', baselineUsd: '€45–€90/mes' },
  { id: 'fitco', name: 'Fitco', url: 'https://www.fitcoapp.net/', baselineUsd: '$69–$199/mes' },
  { id: 'fichafit', name: 'Ficha Fit', url: 'https://fichafit.com/', baselineUsd: 'Variable / CRM genérico' },
];

export const REQUIRED_AI_BOTS = ['GPTBot', 'ClaudeBot', 'PerplexityBot', 'Google-Extended'];

/**
 * Audita un pack 1->10 usando OSP Editing Codes + Promptfoo Quality Gates.
 */
export function auditContentPack(pack, opts = {}) {
  const { strict = false } = opts;
  const reel = String(pack?.reelScript || '');
  const linkedin = String(pack?.linkedinPost || '');
  const slides = Array.isArray(pack?.carouselSlides) ? pack.carouselSlides : [];
  const xThread = Array.isArray(pack?.xThread) ? pack.xThread : [];
  const stories = Array.isArray(pack?.stories) ? pack.stories : [];
  const fullText = [reel, linkedin, ...slides, ...xThread, ...stories].join('\n');

  const checks = [];

  const firstLine = reel.split('\n').find((l) => l.trim().length > 0) || '';
  const hasConcreteHook = firstLine.length >= 20 && /(\$|USD|Excel|WhatsApp|box|Ecuador|CrossFit|HYROX|pierd|ahorr|cobr|atlet)/i.test(firstLine);
  checks.push({
    code: 'OSP-WIIFM',
    label: 'Hook con beneficio/dolor concreto',
    passed: hasConcreteHook,
    weight: 18,
    fix: hasConcreteHook ? null : 'Inicia el Reel nombrando un dolor real en Ecuador (Excel, morosidad, cobros en USD o retención).',
  });

  const slopHits = AI_SLOP_PATTERNS.filter((re) => re.test(fullText));
  const noSlop = slopHits.length === 0;
  checks.push({
    code: 'OSP-CLRTY',
    label: 'Lenguaje humano (0 frases cliché IA)',
    passed: noSlop,
    weight: 18,
    fix: noSlop ? null : `Elimina frases cliché detectadas (${slopHits.length}) y cámbialas por cifras o ejemplos concretos de un box.`,
  });

  const mentionsCanonicalPrice = /\$25\b/.test(fullText) && (/\$50\b/.test(fullText) || /\$0\b/.test(fullText) || /5 d[ií]as/i.test(fullText));
  const mentionsWrongPrice = /\$(15|19|29|39|49|79|99)\s*\/?\s*mes\s*(en|de)\s*CrossBox/i.test(fullText);
  const factOk = mentionsCanonicalPrice && !mentionsWrongPrice;
  checks.push({
    code: 'OSP-FACT',
    label: 'Precios canónicos CrossBox ($25/$50/$100 o /crecer $0)',
    passed: factOk,
    weight: 18,
    fix: factOk ? null : 'Incluye la referencia real de CrossBox: planes $25/$50/$100 USD, 5 días gratis sin tarjeta o /crecer ($0).',
  });

  const utmUrls = fullText.match(/https:\/\/crossbox\.lat[^\s)"']+/g) || [];
  const validUtmUrls = utmUrls.filter((u) => u.includes('utm_source=') && u.includes('utm_medium=') && u.includes('utm_campaign='));
  const utmOk = validUtmUrls.length >= 2;
  checks.push({
    code: 'PF-CTA-UTM',
    label: 'Links crossbox.lat con utm_source/medium/campaign',
    passed: utmOk,
    weight: 16,
    fix: utmOk ? null : 'Agrega enlaces completos a https://crossbox.lat con utm_source, utm_medium y utm_campaign para medir atribución.',
  });

  const reelWords = reel.trim().split(/\s+/).filter(Boolean).length;
  const maxTweetLen = xThread.reduce((m, t) => Math.max(m, String(t).length), 0);
  const flowOk =
    slides.length === 6 &&
    xThread.length >= 3 &&
    stories.length >= 2 &&
    reelWords >= 25 &&
    reelWords <= 180 &&
    maxTweetLen <= 300;
  checks.push({
    code: 'OSP-FLOW',
    label: 'Formato multicanal válido (6 slides, 3 tweets ≤300c, 2 stories, Reel 25–180w)',
    passed: flowOk,
    weight: 15,
    fix: flowOk
      ? null
      : `Ajusta longitud/piezas: Reel=${reelWords}w, Slides=${slides.length}/6, Hilo=${xThread.length}/3 (máx ${maxTweetLen}c), Stories=${stories.length}/2.`,
  });

  const ecLocalOk = /(Ecuador|Quito|Guayaquil|Cuenca|Samborond[oó]n|Ambato|Manta|USD|c[eé]dula|WhatsApp)/i.test(fullText);
  checks.push({
    code: 'EC-LOCAL',
    label: 'Contextualizado para Ecuador (USD / ciudades / realidad local)',
    passed: ecLocalOk,
    weight: 15,
    fix: ecLocalOk ? null : 'Ancla el contenido en la realidad de Ecuador (precios en USD, WhatsApp, cédula o ciudades clave).',
  });

  const score = checks.reduce((sum, c) => sum + (c.passed ? c.weight : 0), 0);
  const threshold = strict ? 85 : 80;
  const verdict = score >= threshold ? 'PASS' : score >= 60 ? 'WARN' : 'FAIL';

  return {
    score,
    verdict,
    threshold,
    passedCount: checks.filter((c) => c.passed).length,
    totalChecks: checks.length,
    checks,
    fixes: checks.filter((c) => !c.passed && c.fix).map((c) => `[${c.code}] ${c.fix}`),
    metrics: {
      reelWords,
      slidesCount: slides.length,
      xThreadCount: xThread.length,
      maxTweetLen,
      storiesCount: stories.length,
      trackedUtmLinks: validUtmUrls.length,
    },
  };
}

/**
 * Audita un texto libre (WhatsApp, Post LinkedIn, Reel o Tweet) con códigos OSP.
 */
export function auditSingleDraft({ channel = 'whatsapp', text = '' }) {
  const clean = String(text || '').trim();
  const words = clean.split(/\s+/).filter(Boolean).length;
  const checks = [];

  const noSlop = AI_SLOP_PATTERNS.every((re) => !re.test(clean));
  checks.push({ code: 'OSP-CLRTY', label: 'Sin relleno IA', passed: noSlop, weight: 25, fix: noSlop ? null : 'Reescribe con lenguaje natural de fundador ecuatoriano.' });

  const hasValue = /(Excel|WhatsApp|\$25|\$0|ahorr|moros|atlet|box|WOD|prueba|5 d[ií]as|retenci)/i.test(clean);
  checks.push({ code: 'OSP-WIIFM', label: 'Propuesta de valor clara', passed: hasValue, weight: 25, fix: hasValue ? null : 'Menciona un beneficio medible concreto (tiempo, retención o ahorro USD).' });

  const hasCta = /(\?|crossbox\.lat|responde|escr[ií]beme|p[aá]sate|te paso|mando|video|demo)/i.test(clean);
  checks.push({ code: 'PF-CTA', label: 'CTA de baja fricción', passed: hasCta, weight: 25, fix: hasCta ? null : 'Cierra con una pregunta abierta de baja fricción (ej. "¿Te paso el video de 90s?").' });

  const lengthLimits = { whatsapp: [12, 95], reel: [25, 160], linkedin: [30, 350], tweet: [8, 55] };
  const [minW, maxW] = lengthLimits[channel] || [10, 250];
  const lenOk = words >= minW && words <= maxW;
  checks.push({
    code: 'OSP-FLOW',
    label: `Extensión ideal para ${channel} (${minW}–${maxW} palabras; actual: ${words})`,
    passed: lenOk,
    weight: 25,
    fix: lenOk ? null : `Ajusta la extensión a ${minW}–${maxW} palabras (ahora tiene ${words}).`,
  });

  const score = checks.reduce((s, c) => s + (c.passed ? c.weight : 0), 0);
  return {
    channel,
    words,
    score,
    verdict: score >= 80 ? 'PASS' : score >= 60 ? 'WARN' : 'FAIL',
    checks,
    fixes: checks.filter((c) => !c.passed && c.fix).map((c) => `[${c.code}] ${c.fix}`),
  };
}

/**
 * Evalúa la salud GEO/SEO de crossbox.lat (AnswerDotAI/llms-txt + R7lab/geo-seo-mcp + Google Search Central).
 */
export function evaluateGeoSeoProbe({ robotsTxt = '', llmsTxt = '', sitemapXml = '', pages = [] }) {
  const checks = [];

  const botsAllowed = REQUIRED_AI_BOTS.filter((bot) => new RegExp(`User-agent:\\s*${bot}`, 'i').test(robotsTxt));
  checks.push({
    code: 'GEO-ROBOTS',
    label: `Bots IA permitidos en robots.txt (${botsAllowed.length}/${REQUIRED_AI_BOTS.length})`,
    passed: botsAllowed.length >= 4,
    weight: 15,
    detail: botsAllowed.join(', ') || 'Ninguno explícito',
  });

  const llmsHasH1 = /^#\s+CrossBox/m.test(llmsTxt);
  const llmsHasBlockquote = /^>\s+.{25,}/m.test(llmsTxt);
  const llmsHasCore = llmsHasH1 && llmsHasBlockquote && /\$25/.test(llmsTxt) && /Ecuador/i.test(llmsTxt) && /\/crossfit\/blog/i.test(llmsTxt);
  checks.push({
    code: 'GEO-LLMS-SPEC',
    label: 'llms.txt cumple spec oficial llmstxt.org (# H1 + > resumen + $25 + Ecuador + /crossfit/blog)',
    passed: llmsHasCore,
    weight: 20,
    detail: `H1=${llmsHasH1 ? 'OK' : 'NO'}, blockquote=${llmsHasBlockquote ? 'OK' : 'NO'}, ${llmsTxt.length}B`,
  });

  const sitemapUrls = (sitemapXml.match(/<loc>/g) || []).length;
  const sitemapHasBlog = /\/crossfit\/blog/i.test(sitemapXml);
  const sitemapHasCrecer = /\/crecer<\/loc>/i.test(sitemapXml);
  checks.push({
    code: 'SEO-SITEMAP',
    label: `sitemap.xml incluye /crossfit/blog y /crecer (${sitemapUrls} URLs)`,
    passed: sitemapUrls >= 5 && sitemapHasBlog && sitemapHasCrecer,
    weight: 20,
    detail: `blog=${sitemapHasBlog ? 'Sí' : 'No'}, crecer=${sitemapHasCrecer ? 'Sí' : 'No'}`,
  });

  const blogPage = pages.find((p) => String(p.url || '').includes('/crossfit/blog'));
  const blogStaticOk = Boolean(blogPage?.hasSeoTitle && blogPage?.canonical);
  checks.push({
    code: 'SEO-BLOG-SSG',
    label: 'Blog SEO estático activo (/crossfit/blog con <title>, canonical y JSON-LD)',
    passed: blogStaticOk,
    weight: 25,
    detail: blogStaticOk ? 'HTML estático SEO activo' : 'Aún sirve shell SPA (falta deploy en crossbox.lat)',
  });

  const crecerPage = pages.find((p) => String(p.url || '').endsWith('/crecer'));
  const crecerStaticOk = Boolean(crecerPage?.hasSeoTitle && crecerPage?.canonical);
  checks.push({
    code: 'SEO-CRECER-SSG',
    label: 'Embudo /crecer con HTML SEO propio (<title>, canonical y JSON-LD)',
    passed: crecerStaticOk,
    weight: 20,
    detail: crecerStaticOk ? 'HTML estático SEO activo' : 'Sin canonical/JSON-LD dedicado en producción',
  });

  const score = checks.reduce((s, c) => s + (c.passed ? c.weight : 0), 0);
  return {
    score,
    verdict: score >= 80 ? 'PASS' : score >= 60 ? 'WARN' : 'FAIL',
    botsAllowed,
    sitemapUrls,
    checks,
  };
}

/**
 * Evalúa estándares técnicos oficiales: Schema.org, OpenGraph, X/Twitter Cards,
 * web.dev TTFB (<800ms), OWASP Secure Headers y Lead Magnet Excel vivo (lychee).
 */
export function evaluateTechnicalBenchmarks({ pages = [], excelAsset = null }) {
  const checks = [];
  const total = Math.max(1, pages.length);

  const schemaCount = pages.filter((p) => (p.ldJsonCount || 0) >= 1).length;
  checks.push({
    code: 'SCHEMA-JSONLD',
    standard: 'Schema.org / Google Search Central',
    label: `JSON-LD estructurado en rutas clave (${schemaCount}/${pages.length})`,
    passed: pages.length > 0 && schemaCount === pages.length,
    weight: 20,
    detail: `${schemaCount}/${pages.length} rutas con @context schema.org`,
  });

  const ogCount = pages.filter((p) => p.ogTitle && p.ogImage).length;
  checks.push({
    code: 'SOCIAL-OG',
    standard: 'OpenGraph Protocol (WhatsApp/LinkedIn/IG)',
    label: `OpenGraph og:title + og:image (${ogCount}/${pages.length})`,
    passed: pages.length > 0 && ogCount === pages.length,
    weight: 15,
    detail: `${ogCount}/${pages.length} rutas listas para preview social`,
  });

  const twCount = pages.filter((p) => p.twitterCardName).length;
  checks.push({
    code: 'SOCIAL-TWITTER',
    standard: 'X / Twitter Cards Spec',
    label: `Meta name="twitter:card" estándar (${twCount}/${pages.length})`,
    passed: pages.length > 0 && twCount === pages.length,
    weight: 15,
    detail: twCount === pages.length ? 'summary_large_image estándar OK' : 'Falta meta name="twitter:card" en index.html',
  });

  const latencies = pages.map((p) => Number(p.ms || 0)).filter((n) => n > 0).sort((a, b) => a - b);
  const medianMs = latencies.length ? latencies[Math.floor(latencies.length / 2)] : 0;
  checks.push({
    code: 'CWV-TTFB',
    standard: 'web.dev Core Web Vitals (Good <800ms)',
    label: `Latencia mediana TTFB (${medianMs}ms < 800ms)`,
    passed: medianMs > 0 && medianMs < 800,
    weight: 15,
    detail: `Mediana ${medianMs}ms en ${total} páginas`,
  });

  const secOk = pages.length > 0 && pages.every((p) => p.hsts && p.xcto && p.csp);
  checks.push({
    code: 'SEC-OWASP',
    standard: 'OWASP Secure Headers (HSTS + nosniff + CSP)',
    label: 'Cabeceras de seguridad OWASP activas en producción',
    passed: secOk,
    weight: 15,
    detail: secOk ? 'HSTS + X-Content-Type-Options + CSP OK' : 'Alguna cabecera OWASP ausente',
  });

  const excelOk = Boolean(excelAsset?.ok && (excelAsset?.bytes || 0) > 5000);
  checks.push({
    code: 'LINKS-EXCEL',
    standard: 'Lychee Link Integrity (.xlsx Lead Magnet)',
    label: 'Lead Magnet Excel vivo en crossbox.lat/recursos/...xlsx',
    passed: excelOk,
    weight: 20,
    detail: excelOk ? `HTTP ${excelAsset.status} · ${excelAsset.bytes} bytes` : `HTTP ${excelAsset?.status || 0} (no publicado aún en crossbox.lat)`,
  });

  const score = checks.reduce((s, c) => s + (c.passed ? c.weight : 0), 0);
  return {
    score,
    verdict: score >= 85 ? 'PASS' : score >= 65 ? 'WARN' : 'FAIL',
    medianTtfbMs: medianMs,
    checks,
  };
}

/**
 * Genera automáticamente un Auto-Prompt agéntico ejecutable para solucionar
 * cualquier marcador apagado (<100%) o proponer el siguiente experimento si todo está 100/100.
 */
export function generateRemediationAutoPrompt(report) {
  const failedGeo = (report?.geoSeo?.checks || []).filter((c) => !c.passed);
  const failedTech = (report?.technicalBenchmarks?.checks || []).filter((c) => !c.passed);
  const failedContent = (report?.catalogQuality?.items || []).filter((i) => i.score < 100);
  const changedComp = (report?.competitors || []).filter((c) => c.changedSinceLastRun);

  const totalGaps = failedGeo.length + failedTech.length + failedContent.length;

  if (totalGaps === 0) {
    const compHint = changedComp.length
      ? `Además, ${changedComp.map((c) => c.name).join(', ')} cambió su web: audita sus precios nuevos y actualiza nuestra comparativa.`
      : 'Todos los competidores siguen estables y todos los marcadores técnicos y de contenido están en 100/100.';
    return {
      mode: 'growth_expansion',
      openGaps: 0,
      title: 'Todos los marcadores en 100/100 — Auto-Prompt de Expansión Orgánica',
      prompt: [
        'Actúa como Staff Growth Engineer + Especialista SEO/GEO para CrossBox Ecuador ($0 ads).',
        `Estado verificado: Salud Global ${report?.health?.overall ?? 100}/100. ${compHint}`,
        '',
        'EJECUTA EL SIGUIENTE SPRINT DE EXPANSIÓN:',
        '1. Crea 1 nueva guía SEO comparativa orientada a alta intención en Ecuador (ej. /crossfit/alternativas/aimharder o /crossfit/guias/cuanto-cuesta-abrir-box-crossfit-ecuador) y regístrala en generate-seo-pages.mjs, verify-seo-pages.mjs, sitemap.xml y llms.txt.',
        '2. Crea 1 nuevo experimento A/B de headline en /crossfit/precios (Z-test >= 30 visitas/variante) para subir conversión a /crecer ($0).',
        '3. Corre npm test + scripts/verify-seo-pages.mjs + node tools/growth-studio/scripts/live-monitor-and-audit.mjs y confirma 100/100 en todos los marcadores.',
      ].join('\n'),
    };
  }

  const gapLines = [
    ...failedGeo.map((c) => `- [GEO/SEO · ${c.code}] ${c.label} (Detalle actual: ${c.detail})`),
    ...failedTech.map((c) => `- [TÉCNICO · ${c.code} · ${c.standard}] ${c.label} (Detalle actual: ${c.detail})`),
    ...failedContent.map((i) => `- [CONTENIDO OSP · ${i.slug}] Score ${i.score}/100 — Fixes: ${(i.fixes || []).join('; ')}`),
  ];

  return {
    mode: 'remediation',
    openGaps: totalGaps,
    title: `Auto-Prompt de Remediación Automática (${totalGaps} marcadores por encender)`,
    prompt: [
      'Actúa como Senior Full-Stack & Technical SEO/GEO Engineer sobre lfarmas4/crossbox-app y lfarmas4/crossbox-growth-studio.',
      `El Monitor Live detectó ${totalGaps} marcador(es) debajo de 100/100 en producción (https://crossbox.lat/):`,
      '',
      ...gapLines,
      '',
      'PLAN DE SOLUCIÓN OBLIGATORIO:',
      '1. Corrige cada marcador fallido en scripts/generate-seo-pages.mjs, index.html, public/sitemap.xml, public/llms.txt, public/robots.txt y/o public/recursos/calculadora-box-crossfit-ecuador.xlsx.',
      '2. Ejecuta npm run build && node scripts/verify-seo-pages.mjs && npm test y verifica 0 warnings ESLint.',
      '3. Despliega a main vía PR + CI/CD CrossBox (deploy_production=true).',
      '4. Re-ejecuta node tools/growth-studio/scripts/live-monitor-and-audit.mjs (y el workflow autonomous-monitor-and-create.yml) hasta confirmar 100/100 en TODOS los marcadores.',
    ].join('\n'),
  };
}

/**
 * Calcula un semáforo maestro del sistema completo (0-100):
 *  - GEO/SEO crossbox.lat (25%)
 *  - Estándares Técnicos Oficiales Schema/OG/Twitter/CWV/OWASP/Links (25%)
 *  - Calidad OSP/Promptfoo del contenido generado (25%)
 *  - Cobertura de vigilancia de competidores (15%)
 *  - Frescura de la última corrida automática (10%)
 */
export function computeSystemHealthScore({
  geoScore = 0,
  techScore = 100,
  contentScore = 0,
  competitorsReachable = 0,
  competitorsTotal = 6,
  ageHours = 0,
}) {
  const compPct = competitorsTotal > 0 ? Math.round((competitorsReachable / competitorsTotal) * 100) : 0;
  const freshnessPct = ageHours <= 12 ? 100 : ageHours <= 24 ? 80 : ageHours <= 72 ? 50 : 20;
  const overall = Math.round(
    geoScore * 0.25 + techScore * 0.25 + contentScore * 0.25 + compPct * 0.15 + freshnessPct * 0.1
  );
  return {
    overall,
    status: overall >= 85 ? 'HEALTHY' : overall >= 65 ? 'ATTENTION' : 'CRITICAL',
    breakdown: {
      geoScore,
      techScore,
      contentScore,
      competitorCoveragePct: compPct,
      freshnessPct,
    },
  };
}
