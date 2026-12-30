/**
 * CrossBox Growth Studio — Contrasted Multi-Test Security, AI-Science & Startup-Program Audit Engine
 * ==================================================================================================
 * Ejecuta 18 pruebas verificables (6 dominios × 3 pruebas contrastadas A/B/C) para detectar
 * FALSOS POSITIVOS entre chequeos superficiales y estándares reales de la industria:
 *  - OWASP Top 10:2025, OWASP ASVS 5.0, OWASP Secure Headers Project, NIST CSF 2.0
 *  - IETF RFC 6797 (HSTS), RFC 7208 (SPF), RFC 7489 (DMARC), RFC 8446 (TLS 1.3), RFC 8659 (CAA), RFC 9116 (security.txt)
 *  - Papers oficiales: Aggarwal et al. KDD '24 (GEO), Chen et al. '25 (Earned Media), Vercel/MERJ '24, Meta HSTU ICML '24
 *  - Programas Startups Ecuador/LATAM ($72k+ bootstrapped) & LOPDP / SPDP 2025-2026 Ecuador
 *
 * 100% ESM puro (reutilizable en CLI Node 22, GitHub Actions, React UI y Servidor MCP).
 */

export const VERIFIED_APPSEC_GITHUB_STACK = [
  { id: 'trivy', repo: 'aquasecurity/trivy', stars: '41,507', license: 'Apache-2.0', category: 'SCA / IaC / SBOM', role: 'Vulnerabilidades npm/lockfiles, secretos y misconfigs en CI', cmd: 'trivy fs --scanners vuln,misconfig,secret .' },
  { id: 'nuclei', repo: 'projectdiscovery/nuclei', stars: '34,138', license: 'MIT', category: 'DAST Templates', role: 'Detección rápida de dotfiles (.env/.git), CORS reflection y exposiciones Firebase', cmd: 'nuclei -u https://crossbox.lat -tags misconfig,exposure' },
  { id: 'gitleaks', repo: 'gitleaks/gitleaks', stars: '32,255', license: 'MIT', category: 'Secret Scanning', role: 'Escaneo ultrarrápido de secretos en commits, diffs y bundles', cmd: 'gitleaks detect --source . --no-git' },
  { id: 'trufflehog', repo: 'trufflesecurity/trufflehog', stars: '30,425', license: 'AGPL-3.0', category: 'Verified Secrets', role: 'Contrasta Gitleaks verificando activamente si una llave filtrada sigue viva', cmd: 'trufflehog filesystem . --only-verified' },
  { id: 'semgrep', repo: 'semgrep/semgrep', stars: '18,601', license: 'LGPL-2.1', category: 'SAST AST', role: 'Reglas XSS React, CORS inseguro y falta de verifyIdToken en Cloud Functions', cmd: 'semgrep --config p/react --config p/owasp-top-ten src/ functions/' },
  { id: 'zaproxy', repo: 'zaproxy/zaproxy', stars: '16,609', license: 'Apache-2.0', category: 'DAST / AJAX Spider', role: 'Escaneo pasivo/activo con AJAX spider para SPAs React', cmd: 'docker run -t ghcr.io/zaproxy/zaproxy zap-baseline.py -t https://crossbox.lat' },
  { id: 'osv-scanner', repo: 'google/osv-scanner', stars: '11,908', license: 'Apache-2.0', category: 'Reachability SCA', role: 'Contrasta npm audit/Trivy analizando alcanzabilidad real de CVEs en osv.dev', cmd: 'osv-scanner scan --lockfile=package-lock.json' },
  { id: 'codeql', repo: 'github/codeql', stars: '10,577', license: 'MIT', category: 'Taint SAST', role: 'Rastreo interprocedural fuente→sumidero entre archivos y hooks React', cmd: 'GitHub Actions: github/codeql-action (javascript-security-extended)' },
  { id: 'testssl', repo: 'testssl/testssl.sh', stars: '9,356', license: 'GPL-2.0', category: 'TLS / Ciphers', role: 'Auditoría profunda TLS 1.0–1.3, HSTS preload, CAA, POODLE/ROBOT', cmd: 'testssl.sh --protocols --headers --vulnerabilities crossbox.lat' },
  { id: 'owasp-asvs', repo: 'OWASP/ASVS', stars: '3,948', license: 'CC-BY-SA-4.0', category: 'Benchmark', role: 'Estándar ASVS 5.0.0 (345 controles verificables V1–V17)', cmd: 'Referencia canónica OWASP ASVS 5.0' },
  { id: 'opengrep', repo: 'opengrep/opengrep', stars: '3,573', license: 'LGPL-2.1', category: 'OSS SAST Fork', role: 'Fork comunitario compatible con reglas YAML de Semgrep', cmd: 'opengrep scan --config auto .' },
  { id: 'firepwn', repo: '0xbigshaq/firepwn-tool', stars: '678', license: 'GPL-3.0', category: 'Firebase Black-Box', role: 'Prueba en vivo Firestore/Storage rules como atacante anónimo (detecta drift)', cmd: 'Prueba reglas en producción con sesión anónima' },
  { id: 'csp-evaluator', repo: 'google/csp-evaluator', stars: '408', license: 'Apache-2.0', category: 'CSP Semantic Audit', role: 'Detecta bypasses reales (unsafe-inline, unsafe-eval, gadgets JSONP)', cmd: 'https://csp-evaluator.withgoogle.com/' },
  { id: 'checkdmarc', repo: 'domainaware/checkdmarc', stars: '332', license: 'Apache-2.0', category: 'Email DNS Auth', role: 'Valida SPF (<=10 lookups), DMARC enforced y MTA-STS/DNSSEC', cmd: 'checkdmarc crossbox.lat' },
  { id: 'mdn-observatory', repo: 'mdn/mdn-http-observatory', stars: '155', license: 'MPL-2.0', category: 'HTTP Headers', role: 'Calificación F–A+ de cabeceras de seguridad (sucesor oficial Mozilla Observatory)', cmd: 'npx @mdn/mdn-http-observatory crossbox.lat' },
];

export const STARTUP_PROGRAMS_ECUADOR = [
  { id: 'posthog', name: 'PostHog for Startups', benefit: 'Hasta $50,000 USD (12m)', bootstrapped: true, url: 'https://posthog.com/startups', blocker: 'Requiere correo corporativo @crossbox.lat' },
  { id: 'cloudflare', name: 'Cloudflare for Startups (Tier 3)', benefit: '$10,000 USD + 3 dominios Enterprise (WAF/DDoS/Pages)', bootstrapped: true, url: 'https://www.cloudflare.com/forstartups', blocker: 'Requiere correo @crossbox.lat + páginas legales prerenderizadas' },
  { id: 'sentry', name: 'Sentry for Startups', benefit: 'Hasta $5,000 USD (12m APM + errores)', bootstrapped: true, url: 'https://sentry.io/for/startups', blocker: 'Requiere correo @crossbox.lat' },
  { id: 'microsoft', name: 'Microsoft for Startups', benefit: '$200 inicio → $5,000 Verified Business', bootstrapped: true, url: 'https://startups.microsoft.com', blocker: 'LinkedIn fundador ($200) + SAS/RUC Ecuador ($5,000)' },
  { id: 'google-cloud', name: 'Google for Startups Cloud (Start)', benefit: 'Hasta $2,000 USD (cubre Firebase Blaze + Vertex AI)', bootstrapped: true, url: 'https://cloud.google.com/startup', blocker: 'Requiere correo @crossbox.lat + Billing Account activo' },
  { id: 'aws-activate', name: 'AWS Activate Founders', benefit: '$1,000–$5,000 USD créditos AWS', bootstrapped: true, url: 'https://aws.amazon.com/startups/', blocker: 'Requiere correo @crossbox.lat + web sin páginas vacías' },
  { id: 'apple-bc', name: 'Apple Business Connect (Ecuador)', benefit: 'Branded Mail gratis (logo en Apple Mail)', bootstrapped: true, url: 'https://businessconnect.apple.com', blocker: 'Exige SPF + DKIM + DMARC p=quarantine|reject (pct=100)' },
  { id: 'g2-unified', name: 'G2 Digital Markets (G2 + Capterra + GetApp)', benefit: 'Perfil gratis en 4 directorios (Entity Home + IA)', bootstrapped: true, url: 'https://sell.g2.com', blocker: 'Requiere correo @crossbox.lat + entidad registrada' },
  { id: 'meta-tech', name: 'Meta Tech Provider (WhatsApp Cloud API)', benefit: 'Onboarding multi-box oficial + escala ilimitada', bootstrapped: true, url: 'https://developers.facebook.com', blocker: 'SAS/RUC SCVS + /privacidad y /borrar-cuenta prerenderizados' },
  { id: 'ec-incubators', name: 'IMPAQTO / ConQuito / KrugerLabs / AEI', benefit: 'Códigos partner Linear, Notion 6m, AWS Portfolio ($0 equity)', bootstrapped: true, url: 'https://www.impaqto.net', blocker: 'Aplicar a convocatorias abiertas en Ecuador' },
];

export const AI_CRAWLERS_2026 = [
  'OAI-SearchBot',
  'GPTBot',
  'PerplexityBot',
  'ClaudeBot',
  'Claude-SearchBot',
  'Google-Extended',
  'meta-webindexer',
  'Meta-ExternalAgent',
  'facebookexternalhit',
];

/**
 * Contrasta los 3 tests (A, B, C) dentro de un dominio de seguridad.
 * Si Test A (superficial) aprueba pero Test B o C (profundo) falla, marca DISCREPANCY
 * para exponer falsos positivos con total transparencia.
 */
export function evaluateDomainContrast(domainId, name, standard, tests) {
  const passedCount = tests.filter((t) => t.passed).length;
  const total = tests.length;
  const score = Math.round((passedCount / Math.max(1, total)) * 100);
  const shallowPassed = Boolean(tests[0]?.passed);
  const deepFailed = tests.slice(1).some((t) => !t.passed);
  const contrastStatus =
    passedCount === total
      ? 'VERIFIED_CONSISTENT'
      : shallowPassed && deepFailed
        ? 'FALSE_POSITIVE_CAUGHT'
        : passedCount === 0
          ? 'FAILED_ALL'
          : 'PARTIAL_GAPS';

  return {
    id: domainId,
    name,
    standard,
    score,
    passedCount,
    totalTests: total,
    contrastStatus,
    contrastNote:
      contrastStatus === 'VERIFIED_CONSISTENT'
        ? 'Las 3 pruebas independientes coinciden en PASS.'
        : contrastStatus === 'FALSE_POSITIVE_CAUGHT'
          ? 'CONTRADICCIÓN DETECTADA: la prueba superficial (A) dio PASS pero el contraste profundo (B/C) descubrió brechas reales.'
          : contrastStatus === 'FAILED_ALL'
            ? 'Las 3 pruebas independientes confirman brecha crítica.'
            : 'Cumplimiento parcial; las pruebas contrastadas señalan puntos específicos por corregir.',
    tests,
  };
}

/**
 * Evalúa los 6 dominios × 3 pruebas contrastadas = 18 pruebas verificables.
 */
export function evaluateContrastedSecurityAudit(raw) {
  const domains = [];

  // D1: Transporte, TLS 1.3 & CAA
  const hstsHeader = String(raw?.transport?.hstsHeader || '');
  const hstsMaxAge = Number((hstsHeader.match(/max-age=(\d+)/i) || [])[1] || 0);
  const hstsStrong = hstsMaxAge >= 31536000 && /includeSubDomains/i.test(hstsHeader);
  const httpRedirects = [301, 302, 307, 308].includes(raw?.transport?.httpRedirectStatus) &&
    String(raw?.transport?.httpRedirectLocation || '').startsWith('https://');
  const tlsProto = String(raw?.transport?.tlsProtocol || '');
  const certDays = Number(raw?.transport?.certDaysRemaining || 0);
  const caaValues = Array.isArray(raw?.dns?.caa) ? raw.dns.caa.map((c) => String(c).toLowerCase()) : [];
  const caaHasFirebaseCas = caaValues.some((v) => v.includes('pki.goog')) && caaValues.some((v) => v.includes('letsencrypt.org'));

  domains.push(
    evaluateDomainContrast('transport-tls-caa', '1. Transporte HTTPS, TLS 1.3 & DNS CAA', 'RFC 6797 · RFC 8446 · RFC 8659 · OWASP A04', [
      {
        id: 'D1-A',
        role: 'Test A (Cabecera)',
        label: 'HSTS activo (max-age >= 1 año + includeSubDomains)',
        passed: hstsStrong,
        evidence: hstsHeader || 'Sin header HSTS',
      },
      {
        id: 'D1-B',
        role: 'Test B (Contraste Redirección)',
        label: 'HTTP plano redirige (301/308) a HTTPS en crossbox.lat',
        passed: httpRedirects,
        evidence: `HTTP ${raw?.transport?.httpRedirectStatus || 0} → ${raw?.transport?.httpRedirectLocation || 'sin Location'}`,
      },
      {
        id: 'D1-C',
        role: 'Test C (Contraste TLS + CAA)',
        label: 'TLS 1.3 + cert >14d + DNS CAA (pki.goog & letsencrypt.org)',
        passed: tlsProto === 'TLSv1.3' && certDays > 14 && caaHasFirebaseCas,
        evidence: `Proto=${tlsProto || 'N/A'}, cert=${certDays}d, CAA=[${caaValues.join(', ') || 'ninguno'}]`,
      },
    ])
  );

  // D2: CSP Real, XSS & XS-Leaks (Contrasta CSP superficial vs bypasses reales)
  const csp = String(raw?.headers?.csp || '');
  const hasCsp = csp.length > 20;
  const hasUnsafeInline = /script-src[^;]*'unsafe-inline'/i.test(csp);
  const hasUnsafeEval = /script-src[^;]*'unsafe-eval'/i.test(csp);
  const hasLocalhostLeak = /(127\.0\.0\.1|localhost):/i.test(csp);
  const hasObjectNone = /object-src\s+'none'/i.test(csp);
  const cspTrulyHardened = hasCsp && !hasUnsafeInline && !hasUnsafeEval && !hasLocalhostLeak && hasObjectNone;

  const xsHeadersOk =
    Boolean(raw?.headers?.xcto) &&
    Boolean(raw?.headers?.referrerPolicy) &&
    Boolean(raw?.headers?.permissionsPolicy) &&
    /same-origin-allow-popups/i.test(String(raw?.headers?.coop || ''));

  domains.push(
    evaluateDomainContrast('csp-xss-xsleaks', '2. CSP Real, XSS & Aislamiento XS-Leaks', 'Weichselbaum CCS \'16 · OWASP ASVS V3 · OSHP', [
      {
        id: 'D2-A',
        role: 'Test A (Presencia)',
        label: 'Header Content-Security-Policy presente en crossbox.lat',
        passed: hasCsp,
        evidence: hasCsp ? `${csp.length} bytes de directiva CSP` : 'Sin CSP',
      },
      {
        id: 'D2-B',
        role: 'Test B (Contraste CSP Evaluator)',
        label: "CSP sin 'unsafe-inline', sin 'unsafe-eval', sin localhost en prod y con object-src 'none'",
        passed: cspTrulyHardened,
        evidence: `unsafe-inline=${hasUnsafeInline}, unsafe-eval=${hasUnsafeEval}, localhost=${hasLocalhostLeak}, object-none=${hasObjectNone}`,
      },
      {
        id: 'D2-C',
        role: 'Test C (Contraste XS-Leaks)',
        label: 'XCTO + Referrer-Policy + Permissions-Policy + COOP same-origin-allow-popups',
        passed: xsHeadersOk,
        evidence: `XCTO=${Boolean(raw?.headers?.xcto)}, Referrer=${raw?.headers?.referrerPolicy || 'NO'}, Perms=${Boolean(raw?.headers?.permissionsPolicy)}, COOP=${raw?.headers?.coop || 'NO'}`,
      },
    ])
  );

  // D3: DNS Email Anti-Spoofing & RFC 9116 security.txt
  const mxCount = Array.isArray(raw?.dns?.mx) ? raw.dns.mx.length : 0;
  const spfRecord = (raw?.dns?.txt || []).find((t) => /^v=spf1\b/i.test(t)) || '';
  const dmarcRecord = (raw?.dns?.dmarc || []).find((t) => /^v=DMARC1\b/i.test(t)) || '';
  const dmarcEnforced = /p=(quarantine|reject)/i.test(dmarcRecord) && (/pct=100/i.test(dmarcRecord) || !/pct=/i.test(dmarcRecord));
  const secTxtOk =
    Boolean(raw?.securityTxt?.ok) &&
    /text\/plain/i.test(String(raw?.securityTxt?.contentType || '')) &&
    /Contact:/i.test(String(raw?.securityTxt?.body || '')) &&
    /Expires:/i.test(String(raw?.securityTxt?.body || '')) &&
    !/@gmail\.com/i.test(String(raw?.securityTxt?.body || ''));

  domains.push(
    evaluateDomainContrast('dns-email-disclosure', '3. DNS Email Anti-Spoofing (SPF/DMARC) & security.txt', 'RFC 7208 · RFC 7489 · RFC 9116 · Apple Branded Mail', [
      {
        id: 'D3-A',
        role: 'Test A (MX + SPF)',
        label: 'Dominio @crossbox.lat tiene registros MX y SPF (v=spf1)',
        passed: mxCount > 0 && Boolean(spfRecord),
        evidence: `MX=${mxCount}, SPF=${spfRecord || 'ausente'}`,
      },
      {
        id: 'D3-B',
        role: 'Test B (Contraste DMARC)',
        label: '_dmarc.crossbox.lat exige p=quarantine o p=reject (NO p=none)',
        passed: dmarcEnforced,
        evidence: dmarcRecord || 'sin registro _dmarc',
      },
      {
        id: 'D3-C',
        role: 'Test C (Contraste RFC 9116)',
        label: '/.well-known/security.txt servido en text/plain con contacto @crossbox.lat (sin Gmail)',
        passed: secTxtOk,
        evidence: `HTTP ${raw?.securityTxt?.status || 0}, type=${raw?.securityTxt?.contentType || 'N/A'}, gmail=${/@gmail\.com/i.test(String(raw?.securityTxt?.body || ''))}`,
      },
    ])
  );

  // D4: Supply-Chain, Secretos & SAST (Growth Studio + Bundles en vivo)
  const prodVulnsHigh = Number(raw?.supplyChain?.highOrCriticalProdVulns ?? -1);
  const secretsFound = Number(raw?.supplyChain?.leakedSecretsCount ?? -1);
  const sastViolations = Number(raw?.supplyChain?.sastViolationsCount ?? -1);
  const studioCspMeta = Boolean(raw?.supplyChain?.studioHasHardenedMetaCsp);

  domains.push(
    evaluateDomainContrast('supply-chain-sast', '4. Supply-Chain (SCA), Secretos & SAST Estático', 'OWASP A03/A05 · Gitleaks · Semgrep · OSV-Scanner', [
      {
        id: 'D4-A',
        role: 'Test A (SCA Producción)',
        label: 'npm audit --omit=dev reporta 0 vulnerabilidades High/Critical',
        passed: prodVulnsHigh === 0,
        evidence: prodVulnsHigh >= 0 ? `High/Critical prod CVEs=${prodVulnsHigh}` : 'No ejecutado',
      },
      {
        id: 'D4-B',
        role: 'Test B (Contraste Secretos)',
        label: '0 llaves privadas / tokens (PRIVATE KEY, ghp_, sk_live_, PAT) en código y bundles vivos',
        passed: secretsFound === 0,
        evidence: `Secretos detectados=${secretsFound} (${raw?.supplyChain?.scannedFiles || 0} archivos + bundles vivos)`,
      },
      {
        id: 'D4-C',
        role: 'Test C (Contraste SAST + PWA)',
        label: '0 sinks peligrosos (eval/new Function/target=_blank sin noopener) + meta CSP en Growth Studio',
        passed: sastViolations === 0 && studioCspMeta,
        evidence: `Violaciones SAST=${sastViolations}, Studio CSP meta=${studioCspMeta ? 'OK' : 'NO'}`,
      },
    ])
  );

  // D5: Superficie de Ataque, CORS & Aislamiento de Rutas Privadas
  const dotfilesClean = Boolean(raw?.attackSurface?.dotfilesProtected);
  const corsSafe = Boolean(raw?.attackSurface?.corsBlocksEvilOrigin);
  const adminBlocked = Boolean(raw?.attackSurface?.adminRoutesDisallowed) && Boolean(raw?.attackSurface?.sourceMapsNotPublic);

  domains.push(
    evaluateDomainContrast('attack-surface-cors', '5. Superficie de Ataque, CORS & Aislamiento Admin', 'OWASP A01/A02 · Nuclei · Firepwn Baseline', [
      {
        id: 'D5-A',
        role: 'Test A (Dotfiles)',
        label: '/.env y /.git/config no filtran secretos ni configuración en crossbox.lat',
        passed: dotfilesClean,
        evidence: raw?.attackSurface?.dotfilesEvidence || 'Verificado',
      },
      {
        id: 'D5-B',
        role: 'Test B (Contraste CORS)',
        label: 'Origin: https://evil.example NO es reflejado en Access-Control-Allow-Origin',
        passed: corsSafe,
        evidence: raw?.attackSurface?.corsEvidence || 'Sin reflexión',
      },
      {
        id: 'D5-C',
        role: 'Test C (Contraste Admin + Sourcemaps)',
        label: 'Rutas admin/privadas bloqueadas en robots.txt + 0 .js.map públicos descargables',
        passed: adminBlocked,
        evidence: raw?.attackSurface?.adminEvidence || 'Verificado',
      },
    ])
  );

  // D6: Ciencia IA/GEO (Papers KDD '24 / Meta / OpenAI) & Elegibilidad Programas ($72k+ + LOPDP)
  const botsFound = Array.isArray(raw?.aiAndPrograms?.crawlersAllowed) ? raw.aiAndPrograms.crawlersAllowed : [];
  const crawlers2026Ok = botsFound.length >= 7 && Boolean(raw?.aiAndPrograms?.llmsFullExists);
  const waOgOk =
    Boolean(raw?.aiAndPrograms?.ogWithinFirst60Kb) &&
    Boolean(raw?.aiAndPrograms?.ogImageUnder300Kb) &&
    Boolean(raw?.aiAndPrograms?.ogImageValidFormat);
  const programsReady =
    Boolean(raw?.aiAndPrograms?.privacyPrerendered) &&
    Boolean(raw?.aiAndPrograms?.deletionPrerendered) &&
    Number(raw?.aiAndPrograms?.sameAsCount || 0) >= 3 &&
    !Boolean(raw?.aiAndPrograms?.usesPersonalGmailPublicly);

  domains.push(
    evaluateDomainContrast('ai-science-programs-lopdp', '6. Ciencia IA/GEO (Papers) & Programas Startups / LOPDP', 'Aggarwal KDD \'24 · Chen \'25 · Meta Spec · LOPDP/SPDP 2026', [
      {
        id: 'D6-A',
        role: 'Test A (Crawlers IA 2026)',
        label: 'robots.txt declara >=7 bots IA (incl. OAI-SearchBot/Claude-SearchBot/meta-webindexer) + /llms-full.txt',
        passed: crawlers2026Ok,
        evidence: `Bots=${botsFound.length}/${AI_CRAWLERS_2026.length} (${botsFound.join(', ') || 'base'}), llms-full.txt=${Boolean(raw?.aiAndPrograms?.llmsFullExists)}`,
      },
      {
        id: 'D6-B',
        role: 'Test B (Contraste WhatsApp/Meta OG)',
        label: 'Tags og:* dentro de los primeros 60 KB de HTML + og:image JPEG/PNG/WebP < 300 KB',
        passed: waOgOk,
        evidence: `offsetOG=${raw?.aiAndPrograms?.ogByteOffset ?? 'N/A'}B, ogImage=${raw?.aiAndPrograms?.ogImageBytes ?? 0}B (${raw?.aiAndPrograms?.ogImageType || 'N/A'})`,
      },
      {
        id: 'D6-C',
        role: 'Test C (Contraste Programas & LOPDP)',
        label: '/privacidad y /borrar-cuenta prerenderizados + >=3 sameAs + 0 Gmail público',
        passed: programsReady,
        evidence: `privSSG=${Boolean(raw?.aiAndPrograms?.privacyPrerendered)}, delSSG=${Boolean(raw?.aiAndPrograms?.deletionPrerendered)}, sameAs=${raw?.aiAndPrograms?.sameAsCount || 0}, gmailPúblico=${Boolean(raw?.aiAndPrograms?.usesPersonalGmailPublicly)}`,
      },
    ])
  );

  const totalTests = domains.reduce((s, d) => s + d.totalTests, 0);
  const totalPassed = domains.reduce((s, d) => s + d.passedCount, 0);
  const overallScore = Math.round((totalPassed / Math.max(1, totalTests)) * 100);
  const falsePositivesCaught = domains.filter((d) => d.contrastStatus === 'FALSE_POSITIVE_CAUGHT');

  return {
    overallScore,
    totalPassed,
    totalTests,
    grade: overallScore >= 90 ? 'A' : overallScore >= 80 ? 'B' : overallScore >= 65 ? 'C' : 'D',
    falsePositivesCaughtCount: falsePositivesCaught.length,
    falsePositivesCaught: falsePositivesCaught.map((d) => ({ id: d.id, name: d.name, note: d.contrastNote })),
    domains,
  };
}

/**
 * Genera el Auto-Prompt exacto de siguiente fase para llevar la auditoría de seguridad,
 * ciencia IA y programas desde el porcentaje actual hasta 100%.
 */
export function generateSecurity100AutoPrompt(auditSummary) {
  const failedTests = [];
  for (const d of auditSummary?.domains || []) {
    for (const t of d.tests || []) {
      if (!t.passed) {
        failedTests.push({ domain: d.name, standard: d.standard, ...t });
      }
    }
  }

  if (failedTests.length === 0) {
    return {
      currentScore: 100,
      remainingTests: 0,
      title: '100/100 en los 18 Tests Contrastados — Auto-Prompt de Certificación Continua',
      prompt: [
        'Actúa como Principal Security & Growth Architect para CrossBox (crossbox.lat).',
        'Todos los 18 tests contrastados de Seguridad, Ciencia IA/GEO y Programas están en 100%.',
        'Siguiente fase: (1) Ejecutar OWASP ZAP AJAX Spider + TruffleHog + OSV-Scanner en CI semanal, (2) Enviar aplicaciones a PostHog ($50k), Cloudflare Tier 3 ($10k), Sentry ($5k) y Google Start ($2k), (3) Crear perfil unificado G2 Digital Markets y Apple Branded Mail.',
      ].join('\n'),
    };
  }

  const lines = failedTests.map(
    (f) => `- [${f.id} · ${f.domain}] ${f.label} | Evidencia actual: ${f.evidence} (${f.standard})`
  );

  return {
    currentScore: auditSummary?.overallScore ?? 0,
    remainingTests: failedTests.length,
    title: `Auto-Prompt Exacto para Subir de ${auditSummary?.overallScore ?? 0}% → 100% (${failedTests.length} tests por cerrar)`,
    prompt: [
      'Actúa como Principal AppSec, Privacy (LOPDP Ecuador) & GEO Architect sobre lfarmas4/crossbox-app, DNS de crossbox.lat y lfarmas4/crossbox-growth-studio.',
      `Score contrastado actual: ${auditSummary?.overallScore ?? 0}% (${auditSummary?.totalPassed ?? 0}/${auditSummary?.totalTests ?? 18} tests verificables aprobados; ${auditSummary?.falsePositivesCaughtCount ?? 0} falsos positivos detectados por contraste).`,
      '',
      'BRECHAS EXACTAS VERIFICADAS QUE IMPIDEN EL 100%:',
      ...lines,
      '',
      'PLAN DE EJECUCIÓN EN 3 OLEADAS HASTA 100%:',
      'OLEADA 1 — DNS & Correo Corporativo ($0, Namecheap/Cloudflare + Zoho Mail Forever Free):',
      '  1. Configura MX + SPF (v=spf1 include:zoho.com ~all) + DKIM 2048-bit + DMARC (_dmarc.crossbox.lat: v=DMARC1; p=quarantine; pct=100; sp=reject; rua=mailto:dmarc@crossbox.lat).',
      '  2. Publica CAA dual obligatorio para Firebase Hosting: 0 issue "pki.goog" y 0 issue "letsencrypt.org".',
      '  3. Reemplaza el Gmail personal por security@crossbox.lat / privacidad@crossbox.lat / hola@crossbox.lat en /.well-known/security.txt, index.html JSON-LD y páginas legales.',
      '',
      'OLEADA 2 — PR de Hardening & LOPDP/GEO en lfarmas4/crossbox-app (desplegado vía CI/CD CrossBox):',
      '  1. Endurece firebase.json: agrega Cross-Origin-Opener-Policy: same-origin-allow-popups, elimina localhost:8765 de prod CSP, migra scripts inline para quitar unsafe-inline/unsafe-eval y fija object-src \'none\'.',
      '  2. Prerenderiza /privacidad, /terminos, /cookies, /crossfit/legal y /borrar-cuenta en generate-seo-pages.mjs + enlaza en footer; actualiza DPA a 48h (SPDP-SPD-2026-0040-R), bloquea PostHog hasta readStoredConsent() y quita etiqueta "DPO" al fundador (SPDP-SPD-2025-0028-R).',
      '  3. Añade OAI-SearchBot, Claude-SearchBot, meta-webindexer, Meta-ExternalAgent y facebookexternalhit en robots.txt, publica /llms-full.txt, optimiza og:image a <250 KB (1200x630) dentro de los primeros 60 KB del <head>, y añade >=3 enlaces reales a Organization.sameAs (LinkedIn, G2/Capterra, Crunchbase, Play Store).',
      '',
      'OLEADA 3 — Contraste Final y Aplicaciones ($72,000+ en créditos):',
      '  1. Re-ejecuta `node tools/growth-studio/scripts/security-and-standards-audit.mjs --pass=3` hasta confirmar 18/18 (100%) y 0 falsos positivos.',
      '  2. Migra Growth Studio a subdominio dedicado (studio.crossbox.lat en Cloudflare Pages) para eliminar riesgo de origen compartido en GitHub Pages.',
      '  3. Envía solicitudes a PostHog ($50k), Cloudflare Tier 3 ($10k), Sentry ($5k), Google Start ($2k), AWS Activate ($1k-$5k), Apple Branded Mail y G2 Digital Markets.',
    ].join('\n'),
  };
}
