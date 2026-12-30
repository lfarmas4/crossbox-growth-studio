/**
 * CrossBox Growth Studio — Active Quality Auditor & Monitoring Engine
 * ===================================================================
 * Transporta y unifica estándares probados de repositorios open-source verificados:
 *  - OSP Content Editing Codes (`open-strategy-partners/osp_marketing_tools`, MIT)
 *  - Declarative Quality Gates (`promptfoo/promptfoo`, MIT)
 *  - GEO / AI Crawler Readiness (`R7lab/geo-seo-mcp`, MIT)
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
    role: 'Vigilancia activa, auditoría OSP/Promptfoo, GEO crossbox.lat y telemetría en vivo',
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
 * Audita una pieza o un pack 1->10 usando OSP Editing Codes + Promptfoo Quality Gates.
 * Devuelve score 0-100, veredicto PASS/WARN/FAIL y correcciones accionables.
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

  // 1. OSP [WIIFM] — Hook / Beneficio concreto al inicio del Reel
  const firstLine = reel.split('\n').find((l) => l.trim().length > 0) || '';
  const hasConcreteHook = firstLine.length >= 20 && /(\$|USD|Excel|WhatsApp|box|Ecuador|CrossFit|HYROX|pierd|ahorr|cobr|atlet)/i.test(firstLine);
  checks.push({
    code: 'OSP-WIIFM',
    label: 'Hook con beneficio/dolor concreto',
    passed: hasConcreteHook,
    weight: 18,
    fix: hasConcreteHook ? null : 'Inicia el Reel nombrando un dolor real en Ecuador (Excel, morosidad, cobros en USD o retención).',
  });

  // 2. OSP [CLRTY] — Cero relleno genérico de IA (Anti-AI-Slop)
  const slopHits = AI_SLOP_PATTERNS.filter((re) => re.test(fullText));
  const noSlop = slopHits.length === 0;
  checks.push({
    code: 'OSP-CLRTY',
    label: 'Lenguaje humano (0 frases cliché IA)',
    passed: noSlop,
    weight: 18,
    fix: noSlop ? null : `Elimina frases cliché detectadas (${slopHits.length}) y cámbialas por cifras o ejemplos concretos de un box.`,
  });

  // 3. OSP [FACT] — Consistencia con precios canónicos CrossBox ($25/$50/$100) y sin tarifas falsas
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

  // 4. Promptfoo [CTA-UTM] — Enlaces crossbox.lat con UTMs válidos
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

  // 5. OSP [FLOW] — Estructura multicanal completa y límites de longitud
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

  // 6. Ecuador Context [EC-LOCAL] — Relevancia local (Ecuador, USD, WhatsApp, cédula o ciudades EC)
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
 * Audita un texto libre (WhatsApp, Post LinkedIn, Reel suelto o artículo) con códigos OSP.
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

  const lengthLimits = {
    whatsapp: [12, 95],
    reel: [25, 160],
    linkedin: [30, 350],
    tweet: [8, 55],
  };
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
 * Evalúa la salud GEO/SEO de crossbox.lat a partir de sondas HTTP reales.
 */
export function evaluateGeoSeoProbe({ robotsTxt = '', llmsTxt = '', sitemapXml = '', pages = [] }) {
  const checks = [];

  const botsAllowed = REQUIRED_AI_BOTS.filter((bot) => new RegExp(`User-agent:\\s*${bot}`, 'i').test(robotsTxt));
  const botsOk = botsAllowed.length >= 3;
  checks.push({
    code: 'GEO-ROBOTS',
    label: `Bots IA permitidos en robots.txt (${botsAllowed.length}/${REQUIRED_AI_BOTS.length})`,
    passed: botsOk,
    weight: 20,
    detail: botsAllowed.join(', ') || 'Ninguno explícito',
  });

  const llmsHasCore = llmsTxt.length > 500 && /\$25/.test(llmsTxt) && /Ecuador/i.test(llmsTxt);
  checks.push({
    code: 'GEO-LLMS',
    label: 'llms.txt publicado con precios $25 USD y foco Ecuador',
    passed: llmsHasCore,
    weight: 25,
    detail: `${llmsTxt.length} bytes`,
  });

  const sitemapUrls = (sitemapXml.match(/<loc>/g) || []).length;
  const sitemapHasBlog = /\/crossfit\/blog/i.test(sitemapXml);
  checks.push({
    code: 'SEO-SITEMAP',
    label: `sitemap.xml válido (${sitemapUrls} URLs, blog incluido: ${sitemapHasBlog ? 'Sí' : 'No'})`,
    passed: sitemapUrls >= 5 && sitemapHasBlog,
    weight: 20,
    detail: `${sitemapUrls} URLs`,
  });

  const livePagesOk = pages.length > 0 && pages.every((p) => p.status === 200);
  checks.push({
    code: 'HTTP-200',
    label: 'Todas las rutas comerciales responden HTTP 200',
    passed: livePagesOk,
    weight: 15,
    detail: `${pages.filter((p) => p.status === 200).length}/${pages.length} OK`,
  });

  const blogPage = pages.find((p) => String(p.url || '').includes('/crossfit/blog'));
  const blogStaticOk = Boolean(blogPage?.hasSeoTitle);
  checks.push({
    code: 'SEO-BLOG-SSG',
    label: 'Blog SEO estático desplegado en producción (/crossfit/blog con <title>/canonical propio)',
    passed: blogStaticOk,
    weight: 20,
    detail: blogStaticOk ? 'HTML estático SEO activo' : 'Aún sirve shell SPA (falta merge a main + deploy crossbox.lat)',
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
 * Calcula un semáforo maestro del sistema completo (0-100) combinando:
 *  - Salud GEO/SEO de crossbox.lat (35%)
 *  - Calidad OSP/Promptfoo del contenido generado (35%)
 *  - Cobertura de vigilancia de competidores (20%)
 *  - Frescura de la última corrida automática (10%)
 */
export function computeSystemHealthScore({ geoScore = 0, contentScore = 0, competitorsReachable = 0, competitorsTotal = 6, ageHours = 0 }) {
  const compPct = competitorsTotal > 0 ? Math.round((competitorsReachable / competitorsTotal) * 100) : 0;
  const freshnessPct = ageHours <= 12 ? 100 : ageHours <= 24 ? 80 : ageHours <= 72 ? 50 : 20;
  const overall = Math.round(geoScore * 0.35 + contentScore * 0.35 + compPct * 0.2 + freshnessPct * 0.1);
  return {
    overall,
    status: overall >= 80 ? 'HEALTHY' : overall >= 60 ? 'ATTENTION' : 'CRITICAL',
    breakdown: { geoScore, contentScore, competitorCoveragePct: compPct, freshnessPct },
  };
}
