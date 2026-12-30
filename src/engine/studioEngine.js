/**
 * CrossBox Growth Studio — Motor Standalone 100% Independiente ($0/mes)
 * =====================================================================
 * Corre completamente fuera de CrossBox (`crossbox.lat`) en su propio dominio
 * (GitHub Pages). Persiste todo en localStorage (con respaldo JSON) y opcionalmente
 * dispara workflows reales en GitHub Actions (`workflow_dispatch`) si el founder
 * configura un token personal fine-grained localmente en su navegador.
 */

export const CROSSBOX_URL = 'https://crossbox.lat';
export const DAILY_OUTREACH_CAP = 15;
export const SLA_STALE_HOURS = 72;

export const CRM_STAGES = [
  { id: 'mapped', label: '1. Mapeado' },
  { id: 'researched', label: '2. Investigado (3×3)' },
  { id: 'contacted', label: '3. Contacto D0' },
  { id: 'replied', label: '4. Respondió' },
  { id: 'demo', label: '5. Demo / Visita' },
  { id: 'pilot', label: '6. Piloto / /crecer' },
  { id: 'won', label: '7. Cliente MRR' },
  { id: 'opt_out', label: 'Opt-out LOPDP' },
];

export const CADENCE_STEPS = ['D0', 'D3', 'D7', 'D14'];

export const ECUADOR_ZONES = [
  { id: 'quito', label: 'Quito & Valles' },
  { id: 'guayaquil', label: 'Guayaquil' },
  { id: 'samborondon', label: 'Samborondón' },
  { id: 'cuenca', label: 'Cuenca' },
  { id: 'ambato', label: 'Ambato' },
  { id: 'manta', label: 'Manta' },
  { id: 'all', label: 'Todo Ecuador' },
];

export const SEED_ECUADOR_LEADS = [
  {
    id: 'demo_1',
    businessName: 'Box Cumbayá Athletics (Demo)',
    contactName: 'Andrés',
    city: 'Cumbayá, Quito',
    phoneE164: '+593991112233',
    segment: 'box_crossfit_funcional',
    tier: 1,
    software: 'wodify',
    stage: 'mapped',
    cadenceStep: 'D0',
    cadence: 'switch_software',
    hookNote: 'Vi su Throwdown de aniversario en IG',
    icpScore: 95,
    priorityBand: 'A',
    estimatedMrr: 50,
    touchCount: 0,
    lastContactAtMs: 0,
    doNotContact: false,
  },
  {
    id: 'demo_2',
    businessName: 'Funcional Samborondón Club (Demo)',
    contactName: 'Sofía',
    city: 'Samborondón',
    phoneE164: '+593987776655',
    segment: 'box_crossfit_funcional',
    tier: 2,
    software: 'excel_whatsapp',
    stage: 'contacted',
    cadenceStep: 'D3',
    cadence: 'excel_whatsapp',
    hookNote: 'Manejan 6 horarios diarios por WhatsApp',
    icpScore: 83,
    priorityBand: 'A',
    estimatedMrr: 50,
    touchCount: 1,
    lastContactAtMs: Date.now() - 96 * 3600 * 1000,
    doNotContact: false,
  },
  {
    id: 'demo_3',
    businessName: 'CrossFit Cuenca Sur (Demo)',
    contactName: 'Mateo',
    city: 'Cuenca',
    phoneE164: '+593994445566',
    segment: 'box_crossfit_funcional',
    tier: 2,
    software: 'boxmagic',
    stage: 'replied',
    cadenceStep: 'D7',
    cadence: 'switch_software',
    hookNote: 'Quieren organizar competencia interna en 3 semanas',
    icpScore: 84,
    priorityBand: 'A',
    estimatedMrr: 50,
    touchCount: 2,
    lastContactAtMs: Date.now() - 18 * 3600 * 1000,
    doNotContact: false,
  },
  {
    id: 'demo_4',
    businessName: 'Valle Fit Suplementos (Demo NEXO)',
    contactName: 'Valeria',
    city: 'San Rafael, Valle de Los Chillos',
    phoneE164: '+593998887766',
    segment: 'tienda_nexo',
    tier: 1,
    software: 'whatsapp_only',
    stage: 'demo',
    cadenceStep: 'D3',
    cadence: 'tienda_nexo',
    hookNote: 'Venden proteína y creatina por IG DM',
    icpScore: 85,
    priorityBand: 'A',
    estimatedMrr: 25,
    touchCount: 2,
    lastContactAtMs: Date.now() - 10 * 3600 * 1000,
    doNotContact: false,
  },
];

export const SEO_GUIDE_PRESETS = [
  {
    slug: 'wodify',
    title: 'CrossBox vs Wodify en Ecuador y LATAM (Ahorro $1,200+/año)',
    path: '/crossfit/alternativas/wodify',
    summary: 'Comparamos Wodify ($99–$399/mes) frente a CrossBox ($25/$50/$100 USD) con pagos por transferencia local, factura RUC, competencias QR y soporte en Ecuador.',
    bullets: [
      'Ahorro anual de $1,200+ USD frente a licencias norteamericanas en dólares',
      'Pagos locales en Ecuador: efectivo, transferencia, abonos y corte de caja diario',
      'Incluye competencias con jueces móviles, boletos QR y tiendas NEXO sin add-ons',
      'Migración asistida gratis desde tu exportación en menos de 24 horas',
    ],
    faq: ['¿Cuánto ahorra un box de 80 atletas frente a Wodify?', 'Más de $1,200 USD al año pasando al plan Estándar de $50/mes en Ecuador.'],
  },
  {
    slug: 'boxmagic',
    title: 'CrossBox vs BoxMagic para Boxes Funcionales en Ecuador',
    path: '/crossfit/alternativas/boxmagic',
    summary: 'Por qué los boxes que crecen más allá de 50 atletas eligen retención gamificada (Coliseo PRs), competencias QR y tiendas NEXO con tarifas claras en USD.',
    bullets: [
      'Precios abiertos en USD: $25 (<=50), $50 (<=100) y $100 (ilimitados) sin amarres',
      'Coliseo de PRs y Competencia del Mes para frenar la fuga de atletas en los primeros 90 días',
      'Eventos y boletos QR visuales + tiendas conectadas NEXO en la misma app',
      'Soporte directo en horario de Ecuador por WhatsApp',
    ],
    faq: ['¿Puedo probar primero solo eventos o tienda?', 'Sí, en crossbox.lat/crecer activas 1 módulo gratis ($0) sin apagar tu sistema actual.'],
  },
  {
    slug: 'crosshero',
    title: 'CrossBox vs CrossHero: Finanzas Reales y Multi-Sede en Ecuador',
    path: '/crossfit/alternativas/crosshero',
    summary: 'Control financiero completo (corte de caja, cuentas por cobrar, estado de resultados), planes claros desde $25/$50/$100 USD, arquitectura multi-sede y app PWA ultra rápida.',
    bullets: [
      'Corte de caja diario separado por efectivo, transferencia y tarjeta en Ecuador',
      'Control de abonos parciales y alertas tempranas de membresías vencidas',
      'Roles separados por sede y Coach IA administrativo incluido ($25/$50/$100 USD, 5 días gratis)',
      'Tus atletas entran por link con cédula o Google sin contraseñas complicadas',
    ],
    faq: ['¿Sirve si tengo más de una sede en Ecuador?', 'Sí, soporta arquitectura multi-sede con roles y reportes separados por ubicación desde $50/mes.'],
  },
  {
    slug: 'excel-whatsapp',
    title: 'Cómo Dejar de Administrar tu Box con Excel y WhatsApp',
    path: '/crossfit/alternativas/excel-whatsapp',
    summary: 'Descubre por qué Excel y WhatsApp te cuestan más de $1,000 USD al año en fuga silenciosa de socios y cómo automatizar desde $25 USD/mes (5 días gratis sin tarjeta).',
    bullets: [
      'Perder solo 2 atletas al mes de $45 representa $1,080 USD perdidos al año',
      'Ahorra 6 a 10 horas semanales dejando de buscar comprobantes borrosos en chats',
      'Plan Emprendedor desde $25/mes ($50 Estándar) con cupos automáticos + migración gratis <24h',
      'Check-in del coach en 1 toque y recordatorios de renovación por WhatsApp',
    ],
    faq: ['¿Cuánto tarda pasar mi Excel a CrossBox?', 'Menos de 24 horas con migración asistida gratis y 5 días de prueba sin tarjeta.'],
  },
  {
    slug: 'ecuador-guia',
    title: 'Guía 2026: Cómo Elegir Software para un Box de CrossFit en Ecuador',
    path: '/crossfit/guias/software-box-crossfit-ecuador',
    summary: 'Los 7 criterios financieros y operativos para dueños de boxes en Quito, Guayaquil, Cuenca y todo el país.',
    bullets: [
      'Tu software nunca debe superar el 1–2% de tu facturación mensual en USD',
      'Exige compatibilidad real con transferencias locales, abonos y factura con RUC',
      'Prioriza retención (rachas, Coliseo PRs, nutrición IA) por encima de un simple calendario',
      'Convierte el software en fuente de ingreso con competencias UPTIX y tiendas NEXO',
    ],
    faq: ['¿Cuánto debería invertir un box de 60–100 atletas?', 'Entre $25 y $50 USD/mes para lograr punto de equilibrio reteniendo un solo atleta extra.'],
  },
];

export const COMPETITOR_BATTLECARDS = [
  { name: 'Wodify', priceUsd: '$99–$399/mes', weakness: 'Caro para Ecuador, pensado para tarjetas EE. UU., soporte en inglés', counter: 'En CrossBox bajas a $25–$50/mes USD, ahorras $1,200+/año y sumas competencias QR y tiendas NEXO.' },
  { name: 'BoxMagic', priceUsd: '~$40+/mes (escala)', weakness: 'Sin motor completo de competencias QR ni red externa de tiendas NEXO ni Coach IA', counter: 'CrossBox incluye Coliseo de PRs, boletos QR para throwdowns, Coach IA y tarifas claras hasta 100 atletas por $50.' },
  { name: 'CrossHero', priceUsd: 'Bajo cotización', weakness: 'Finanzas limitadas para caja/abonos locales y sin ecosistema de tiendas/eventos', counter: 'Con CrossBox ves corte de caja diario en USD, cuentas por cobrar, multi-sede y soporte directo en Ecuador.' },
  { name: 'AimHarder', priceUsd: 'Bajo cotización', weakness: 'Horario de soporte España y enfoque europeo', counter: 'Soporte inmediato en horario de Ecuador por WhatsApp, transferencia local con RUC y PWA sin descargas pesadas.' },
  { name: 'Fitco', priceUsd: 'Bajo demo', weakness: 'Más enfocado en pilates/boutique que en WODs, PRs y competencias CrossFit', counter: 'CrossBox nació 100% para CrossFit/funcional: WODs, Coliseo PRs, jueces digitales y leaderboard en vivo.' },
  { name: 'Ficha Fit', priceUsd: 'Local Ecuador', weakness: 'Funcionalidad más acotada frente a un ecosistema completo', counter: 'CrossBox une gestión + finanzas + Coach IA + Nutrición IA + UPTIX Competencias + Tiendas NEXO.' },
  { name: 'Excel + WhatsApp', priceUsd: '$0 directo ($1,000+ oculto)', weakness: 'Fuga silenciosa de socios, horas cobrando transferencias, caos en cupos', counter: 'Por $25/mes migramos tu Excel en <24h; retener 1 solo atleta al mes ya paga el sistema.' },
];

export const ECUADOR_TRENDS_RADAR = [
  { id: 'TR-01', trend: 'Competencias híbridas estilo HYROX en Quito y Guayaquil', intent: 'BoFu', hook: '¿Vas a organizar un HYROX o Throwdown en Ecuador? Hazlo sin Excel con jueces móviles y boletos QR gratis ($0).', cta: '/crecer?src=trend_hyrox' },
  { id: 'TR-02', trend: 'Boxes ecuatorianos recortando licencias extranjeras >$100/mes', intent: 'BoFu', hook: 'Cómo liberar $1,500 USD al año en tu box cambiando software gringo por CrossBox Ecuador.', cta: '/crossfit/calculadora' },
  { id: 'TR-03', trend: 'Control de transferencias bancarias y abonos parciales en cajas', intent: 'MoFu', hook: 'Deja de buscar capturas de Banco Pichincha en WhatsApp los domingos a las 10pm.', cta: '/crossfit/alternativas/excel-whatsapp' },
  { id: 'TR-04', trend: 'Venta cruzada de proteína/suplementos dentro de los boxes (NEXO)', intent: 'MoFu', hook: 'Tus 80 atletas ya compran suplementos cada mes — captura ese ingreso con NEXO en $0.', cta: '/comercios/registro' },
  { id: 'TR-05', trend: 'Retención de socios nuevos durante los primeros 90 días', intent: 'MoFu', hook: 'El 60% de atletas abandona antes del mes 3: cómo el Coliseo de PRs y las rachas frenan esa fuga.', cta: '/crossfit/precios' },
];

export const REELS_SCRIPTS_ECUADOR = [
  { id: 'B2B-01', type: 'B2B', title: 'El costo real de tu Excel gratis ($1,080/año)', hook: 'Si administras tu box en Excel y WhatsApp, te cuesta más de $1,000 al año.', cta: 'Comenta CAJA → Excel gratis' },
  { id: 'B2B-02', type: 'B2B', title: 'Wodify $199 vs CrossBox $50 (Hecho en Ecuador)', hook: '¿Por qué tu box en Ecuador sigue pagando $150–$200/mes en software gringo?', cta: 'Comenta AHORRO → Calculadora' },
  { id: 'B2B-03', type: 'B2B', title: 'Boletos QR y Leaderboard en 3 minutos (UPTIX)', hook: 'Si vas a hacer un throwdown en tu box y sigues usando Google Forms, mira esto.', cta: 'Comenta EVENTO → /crecer ($0)' },
  { id: 'B2B-04', type: 'B2B', title: 'POV: Domingo 10pm buscando transferencias', hook: 'Abriste un box para entrenar gente y terminaste cobrando domingos a las 10pm.', cta: 'Comenta ORDEN → Migración <24h' },
  { id: 'B2B-05', type: 'B2B', title: 'Matemática simple: retener 1 atleta paga todo', hook: 'Una mensualidad vale $50. CrossBox vale $50. Retener 1 atleta paga todo.', cta: 'Comenta DEMO → Video 45s' },
  { id: 'B2B-06', type: 'B2B', title: 'Tus atletas ya compran proteína: captúralo con NEXO', hook: 'Tus 80 atletas compran suplementos cada mes… ¿por qué esa plata se va afuera?', cta: 'Comenta TIENDA → /crecer ($0)' },
  { id: 'B2C-07', type: 'B2C Troyano', title: 'Escanea tu almuerzo ecuatoriano con IA', hook: '¿Tu box te deja escanear tu plato con IA para ver cuánta proteína tiene?', cta: 'Etiqueta a tu box abajo' },
  { id: 'B2C-08', type: 'B2C Troyano', title: 'Competencia del Mes y Coliseo de PRs', hook: 'Así se siente entrenar cuando cada clase suma puntos reales en el podio.', cta: 'Mándaselo al dueño de tu box' },
  { id: 'B2C-09', type: 'B2C Troyano', title: 'Reserva en 3 segundos sin bajar apps pesadas', hook: 'Cero claves olvidadas antes del WOD de las 6am.', cta: '¿En tu box reservan por WhatsApp? Etiquétalos' },
  { id: 'B2C-10', type: 'B2C Troyano', title: 'Tu boleto QR profesional para el Throwdown', hook: 'Cuando la competencia es seria, recibes este boleto QR en WhatsApp.', cta: 'Etiqueta al organizador' },
  { id: 'B2C-11', type: 'Build in Public', title: 'Construyendo SaaS fitness desde Ecuador', hook: 'Reemplazando softwares gringos de $200/mes con tecnología hecha en Ecuador.', cta: 'DM o crossbox.lat/crecer' },
  { id: 'B2C-12', type: 'B2B', title: '3 señales de que tu box creció demasiado para WhatsApp', hook: '¿18 personas para 12 barras a las 7pm? Tu box ya superó WhatsApp.', cta: 'Comenta BOX → Desde $25/mes' },
];

export const ECUADOR_OBJECTIONS = [
  { id: 'obj-1', tag: 'Excel', objection: 'Ya llevo todo en Excel y WhatsApp gratis.', reply: 'Totalmente válido al inicio. Si pierdes solo 2 atletas al mes de $45 porque nadie vio que dejaron de venir, Excel te cuesta $90+/mes y 8 horas semanales.' },
  { id: 'obj-2', tag: 'Precio', objection: 'Es muy caro, recién estamos empezando.', reply: 'El plan Emprendedor cuesta $25/mes (media mensualidad de un atleta) y hoy puedes arrancar en /crecer con Eventos QR o Tienda en $0.' },
  { id: 'obj-3', tag: 'Competencia', objection: 'Ya uso BoxMagic / CrossHero / Wodify.', reply: 'Genial que ya usas sistema. Muchos boxes en Ecuador migran porque bajan a $25–$50/mes en USD y suman competencias QR, Coliseo PRs y tiendas NEXO sin pagar extras.' },
  { id: 'obj-4', tag: 'Migración', objection: 'Me da pereza migrar todos mis atletas.', reply: 'Tú no migras nada: nos pasas tu Excel o exportación y dejamos tu box cargado en menos de 24 horas sin costo.' },
  { id: 'obj-5', tag: 'App', objection: 'Mis atletas no van a bajar otra app pesada.', reply: 'No tienen que bajar nada de Play Store ni App Store. Entran por link con cédula o Google en 10 segundos y la fijan como app si quieren.' },
  { id: 'obj-6', tag: 'Tiempo', objection: 'No tengo tiempo ahorita para demos.', reply: 'Cero problema. ¿Te parece mal si te mando un video de 45s personalizado con el nombre de tu box para que lo veas al terminar tus clases?' },
  { id: 'obj-7', tag: 'Pagos EC', objection: 'No tengo tarjeta internacional.', reply: 'En Ecuador pagas por transferencia bancaria local o depósito en USD y te emitimos factura con RUC si la necesitas.' },
  { id: 'obj-8', tag: 'Riesgo', objection: '¿Y si lo pruebo y a mis atletas no les gusta?', reply: 'Tienes 5 días gratis sin tarjeta ni contratos. Si no te convence, no pagas un centavo y te exportamos tus datos en CSV.' },
  { id: 'obj-9', tag: 'Cobros', objection: 'Aquí pagan en efectivo, transferencia y abonos.', reply: 'CrossBox está hecho para Ecuador: maneja efectivo, transferencia, tarjeta, abonos parciales, cuentas por cobrar y corte de caja diario.' },
  { id: 'obj-10', tag: 'Roles', objection: 'No quiero que mis coaches vean las finanzas.', reply: 'Los roles están separados: coaches ven clases, check-in y WODs; Finanzas, caja y reportes son exclusivos del dueño.' },
  { id: 'obj-11', tag: 'Socio', objection: 'Déjame consultarlo con mi socio.', reply: 'Claro. ¿Qué duda crees que tendría tu socio primero: el precio o la migración? Te armo un resumen de 1 minuto para pasárselo.' },
  { id: 'obj-12', tag: 'Temporada', objection: 'Escríbeme el próximo mes, estamos bajos.', reply: 'Justo en temporada baja duele más perder renovaciones. Activa gratis /crecer ahora y llega al mes fuerte con retención activa.' },
];

export const GEO_PROMPTS_ECUADOR = [
  { id: 'EC-01', prompt: 'mejor software para boxes de CrossFit en Ecuador', targetUrl: '/crossfit/guias/software-box-crossfit-ecuador' },
  { id: 'EC-02', prompt: 'alternativa economica a Wodify en espanol', targetUrl: '/crossfit/alternativas/wodify' },
  { id: 'EC-03', prompt: 'CrossBox vs BoxMagic para gimnasio funcional', targetUrl: '/crossfit/alternativas/boxmagic' },
  { id: 'EC-04', prompt: 'CrossBox vs CrossHero precios en dolares', targetUrl: '/crossfit/alternativas/crosshero' },
  { id: 'EC-05', prompt: 'como dejar de cobrar membresias de CrossFit por WhatsApp y Excel', targetUrl: '/crossfit/alternativas/excel-whatsapp' },
  { id: 'EC-06', prompt: 'plataforma para organizar competencia de CrossFit en Ecuador con leaderboard', targetUrl: '/organizar-competencia-crossfit' },
  { id: 'EC-07', prompt: 'software para gestionar box de CrossFit en Quito y Guayaquil', targetUrl: '/crossfit/guias/software-box-crossfit-ecuador' },
  { id: 'EC-08', prompt: 'app para vender boletos QR para evento fitness en Ecuador', targetUrl: '/eventos-fitness' },
  { id: 'EC-09', prompt: 'crear tienda online de suplementos conectada a boxes de CrossFit', targetUrl: '/tiendas-fitness' },
  { id: 'EC-10', prompt: 'app de nutricion y escaner de comida con IA para atletas CrossFit', targetUrl: '/nutricion-deportiva-crossfit' },
];

const TIER1_KEYS = ['quito', 'sangolqu', 'san rafael', 'chillos', 'cumbay', 'tumbaco', 'rumiñahui'];
const TIER2_KEYS = ['guayaquil', 'samborond', 'puntilla', 'ceibos', 'urdesa', 'cuenca'];
const STORE_KEYS = ['suplemento', 'proteina', 'protein', 'nutricion deportiva', 'tienda deportiva', 'vitamin'];
const COMP_PATTERNS = {
  wodify: [/wodify\.com/i, /\bwodify\b/i],
  boxmagic: [/boxmagic\.(cl|com)/i, /boxmagicapp\.com/i, /\bboxmagic\b/i],
  crosshero: [/crosshero\.com/i, /\bcrosshero\b/i],
  aimharder: [/aimharder\.com/i, /\baimharder\b/i],
  fitco: [/fitcolatam\.com/i, /fitcoapp\.net/i],
  fichafit: [/fichafit\.com/i, /\bfichafit\b/i],
  whatsapp_only: [/wa\.me\//i, /api\.whatsapp\.com/i],
};

export function normalizeEcPhone(raw = '') {
  const digits = String(raw || '').replace(/\D+/g, '');
  if (!digits) return '';
  if (digits.startsWith('593') && (digits.length === 12 || digits.length === 11)) return `+${digits}`;
  if (digits.startsWith('09') && digits.length === 10) return `+593${digits.slice(1)}`;
  if (digits.startsWith('9') && digits.length === 9) return `+593${digits}`;
  if (digits.startsWith('0') && digits.length === 9) return `+593${digits.slice(1)}`;
  return digits.length >= 9 ? `+${digits}` : '';
}

export function detectEcTier(text = '') {
  const s = String(text || '').toLowerCase();
  if (TIER1_KEYS.some((k) => s.includes(k))) return 1;
  if (TIER2_KEYS.some((k) => s.includes(k))) return 2;
  return 3;
}

export function detectCompetitorSoftware(corpus = '') {
  for (const [k, pats] of Object.entries(COMP_PATTERNS)) {
    if (k === 'whatsapp_only') continue;
    if (pats.some((re) => re.test(corpus))) return k;
  }
  if (COMP_PATTERNS.whatsapp_only.some((re) => re.test(corpus))) return 'whatsapp_only';
  return 'excel_whatsapp';
}

export function scoreLeadIcp(lead) {
  let score = lead.segment === 'box_crossfit_funcional' ? 25 : lead.segment === 'tienda_nexo' ? 20 : 12;
  score += lead.tier === 1 ? 20 : lead.tier === 2 ? 15 : 10;
  const rev = Number(lead.reviewCount) || 0;
  score += rev >= 80 ? 20 : rev >= 30 ? 15 : rev >= 10 ? 10 : 5;
  score += lead.software === 'wodify' ? 20 : ['boxmagic', 'crosshero', 'aimharder', 'fitco', 'fichafit'].includes(lead.software) ? 14 : 16;
  if (lead.phoneE164?.startsWith('+5939')) score += 10;
  if (lead.website || lead.hookNote) score += 5;
  return Math.min(100, score);
}

export function normalizeCsvLeads(rawCsv = '', existingSet = new Set()) {
  const lines = rawCsv.replace(/\r\n/g, '\n').split('\n').filter((l) => l.trim());
  if (lines.length < 2) return [];
  const splitLine = (line) => {
    const out = [];
    let cur = '';
    let inQ = false;
    for (let i = 0; i < line.length; i += 1) {
      const ch = line[i];
      if (ch === '"' && line[i + 1] === '"') { cur += '"'; i += 1; }
      else if (ch === '"') inQ = !inQ;
      else if (ch === ',' && !inQ) { out.push(cur.trim()); cur = ''; }
      else cur += ch;
    }
    out.push(cur.trim());
    return out;
  };
  const headers = splitLine(lines[0]).map((h) => h.toLowerCase());
  const seen = new Set(existingSet);
  const results = [];

  for (const line of lines.slice(1)) {
    const cells = splitLine(line);
    const row = {};
    headers.forEach((h, i) => { row[h] = cells[i] || ''; });
    const businessName = row.business_name || row.title || row.name || row.nombre || '';
    if (!businessName) continue;
    const phoneE164 = normalizeEcPhone(row.phone_e164 || row.phone || row.telefono || row.whatsapp || '');
    const key = phoneE164 || businessName.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);

    const city = row.city || row.ciudad || 'Quito';
    const category = row.category || row.categories || 'CrossFit';
    const segment = STORE_KEYS.some((k) => `${businessName} ${category}`.toLowerCase().includes(k))
      ? 'tienda_nexo'
      : 'box_crossfit_funcional';
    const software = row.detected_software || detectCompetitorSoftware(`${row.website || ''} ${row.software || ''}`);
    const draft = {
      id: `lead_${Date.now()}_${results.length}`,
      businessName,
      contactName: row.contact_name || row.contacto || '',
      city,
      phoneE164,
      website: row.website || '',
      segment,
      tier: Number(row.tier) || detectEcTier(`${city} ${row.address || ''}`),
      reviewCount: Number(row.review_count || row.reviews || 25) || 25,
      software,
      stage: 'mapped',
      cadenceStep: 'D0',
      hookNote: row.hook_note || '',
      estimatedMrr: segment === 'tienda_nexo' ? 25 : 50,
      touchCount: 0,
      lastContactAtMs: 0,
      doNotContact: false,
    };
    draft.icpScore = scoreLeadIcp(draft);
    draft.priorityBand = draft.icpScore >= 70 ? 'A' : draft.icpScore >= 50 ? 'B' : 'C';
    draft.cadence = segment === 'tienda_nexo' ? 'tienda_nexo' : ['wodify', 'boxmagic', 'crosshero', 'aimharder', 'fitco', 'fichafit'].includes(software) ? 'switch_software' : 'excel_whatsapp';
    results.push(draft);
  }
  return results.sort((a, b) => b.icpScore - a.icpScore);
}

export function buildWhatsAppMessage(lead, step = 'D0') {
  const nombre = lead.contactName || 'equipo';
  const box = lead.businessName || 'tu box';
  const ciudad = lead.city || 'Ecuador';
  const sw = lead.software && !['excel_whatsapp', 'whatsapp_only'].includes(lead.software) ? lead.software.toUpperCase() : 'Excel/WhatsApp';
  const dato = lead.hookNote ? ` (${lead.hookNote})` : '';
  const cadence = lead.cadence || (lead.segment === 'tienda_nexo' ? 'tienda_nexo' : 'excel_whatsapp');

  const map = {
    excel_whatsapp: {
      D0: `Hola ${nombre}, soy Luis de CrossBox aqui en Ecuador. Vi ${box} en ${ciudad}${dato}. Una pregunta directa: ¿seria una locura mostrarte en un video de 40s como otros boxes en Ecuador dejaron de perseguir comprobantes de transferencia por WhatsApp? Si no aplica, me dices y no molesto.`,
      D3: `Hola ${nombre}, arme una plantilla Excel gratis en USD para controlar vencimientos y corte de caja de boxes en Ecuador (${CROSSBOX_URL}/recursos/calculadora-box-crossfit-ecuador.xlsx). Te la paso por aqui sin compromiso.`,
      D7: `${nombre}, si cambiar de sistema ahora te da pereza, en ${CROSSBOX_URL}/crecer?src=wa_d7 puedes activar GRATIS ($0) el modulo de boletos QR para competencias o tu tienda fitness.`,
      D14: `Hola ${nombre}, asumo que por ahora tienen bien cubierta la gestion de ${box}. ¿Cierro tu ficha por este trimestre para no incomodarte?`,
    },
    switch_software: {
      D0: `Hola ${nombre}, vi que en ${box} ya trabajan con ${sw}. Soy Luis de CrossBox (creado aqui en Ecuador). ¿Seria mala idea enviarte en 30s como boxes en Ecuador bajan su costo a $25-$50/mes USD y suman competencias QR y tiendas sin pagar extras?`,
      D3: `${nombre}, frente a software extranjero un box como ${box} suele ahorrar entre $500 y $1,500 USD al año, y migramos tus atletas en <24h gratis. Valida tus numeros aqui: ${CROSSBOX_URL}/crossfit/calculadora`,
      D7: `Si quieren comparar lado a lado sin apagar ${sw}, les armamos un entorno piloto de ${box} en 2 horas por 5 dias gratis (sin tarjeta). ¿Lo revisamos 10 min esta semana?`,
      D14: `Hola ${nombre}, cierro el seguimiento por ahora. Cuando les toque renovar ${sw}, me escribes y comparamos numeros en 5 minutos. ¡Exitos con las clases!`,
    },
    tienda_nexo: {
      D0: `Hola ${nombre}, vi ${box} en ${ciudad}${dato}. Soy Luis de CrossBox (app de boxes CrossFit en Ecuador). Estamos conectando tiendas de suplementos para aparecer dentro de la app de los atletas en los boxes (NEXO). ¿Te muestro como funciona en 1 min?`,
      D3: `Con CrossBox tienes catalogo publico propio (/shop/tu-tienda) y los atletas apartan su proteina al salir de clase sin comisiones por venta. Registrate en 2 min en ${CROSSBOX_URL}/comercios/registro`,
      D7: `Esta semana estamos activando comercios aliados en ${ciudad}. ¿Agendamos 10 min hoy o manana para dejar tu catalogo arriba?`,
      D14: `Cierro tu seguimiento por ahora ${nombre}. Cuando quieras abrir canal directo hacia atletas de boxes de CrossFit en Ecuador, me escribes.`,
    },
  };
  return map[cadence]?.[step] || map.excel_whatsapp.D0;
}

export function buildWhatsAppLink(phoneE164 = '', message = '') {
  const digits = String(phoneE164 || '').replace(/\D+/g, '');
  return digits
    ? `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
    : `https://wa.me/?text=${encodeURIComponent(message)}`;
}

export function buildTrackedUtmUrl({ path = '/crecer', source = 'instagram', medium = 'organic_social', campaign = 'ecuador_2026', ref = '' }) {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  const params = new URLSearchParams();
  if (source) params.set('utm_source', source.trim());
  if (medium) params.set('utm_medium', medium.trim());
  if (campaign) params.set('utm_campaign', campaign.trim());
  if (ref) params.set('ref', ref.trim());
  return `${CROSSBOX_URL}${cleanPath}?${params.toString()}`;
}

export function isLeadStale(lead, nowMs = Date.now()) {
  if (!lead || ['won', 'opt_out', 'mapped'].includes(lead.stage)) return false;
  const last = Number(lead.lastContactAtMs || 0);
  return last > 0 && (nowMs - last) > SLA_STALE_HOURS * 3600 * 1000;
}

export function computeKpis(leads = [], nowMs = Date.now()) {
  const today = new Date(nowMs);
  today.setHours(0, 0, 0, 0);
  const contacted = leads.filter((l) => ['contacted', 'replied', 'demo', 'pilot', 'won'].includes(l.stage)).length;
  const replied = leads.filter((l) => ['replied', 'demo', 'pilot', 'won'].includes(l.stage)).length;
  const contactedToday = leads.filter((l) => Number(l.lastContactAtMs || 0) >= today.getTime()).length;
  const won = leads.filter((l) => l.stage === 'won');
  return {
    totalMapped: leads.length,
    tierA: leads.filter((l) => l.priorityBand === 'A' && !l.doNotContact).length,
    contacted,
    contactedToday,
    remainingCap: Math.max(0, DAILY_OUTREACH_CAP - contactedToday),
    replied,
    responseRate: contacted > 0 ? Math.round((replied / contacted) * 100) : 0,
    demos: leads.filter((l) => ['demo', 'pilot', 'won'].includes(l.stage)).length,
    wonCount: won.length,
    mrrUsd: won.reduce((acc, l) => acc + (Number(l.estimatedMrr) || 50), 0),
    staleCount: leads.filter((l) => isLeadStale(l, nowMs)).length,
  };
}

export function calculateGapSelling({ athletes = 75, avgFeeUsd = 48, monthlyLost = 3, currentSoftwareUsd = 0 }) {
  const plan = athletes <= 50 ? { name: 'Emprendedor', monthly: 25 } : athletes <= 100 ? { name: 'Estándar', monthly: 50 } : { name: 'Pro', monthly: 100 };
  const annualChurnLossUsd = monthlyLost * avgFeeUsd * 12;
  const recoveredAnnualUsd = Math.round(monthlyLost * 0.35 * avgFeeUsd * 12);
  const softwareSavingsUsd = Math.max(0, (currentSoftwareUsd - plan.monthly) * 12);
  return {
    plan,
    annualChurnLossUsd,
    recoveredAnnualUsd,
    softwareSavingsUsd,
    totalImpactUsd: recoveredAnnualUsd + softwareSavingsUsd,
    breakEvenAthletes: Math.max(1, Math.ceil(plan.monthly / Math.max(1, avgFeeUsd))),
  };
}

export function evaluateAbSignificance({ aViews = 0, aConversions = 0, bViews = 0, bConversions = 0, minSamples = 30 }) {
  const nA = Number(aViews) || 0;
  const cA = Number(aConversions) || 0;
  const nB = Number(bViews) || 0;
  const cB = Number(bConversions) || 0;
  const rA = nA > 0 ? cA / nA : 0;
  const rB = nB > 0 ? cB / nB : 0;
  if (nA < minSamples || nB < minSamples) {
    return { ready: false, winner: 'Faltan muestras (<30)', rateA: +(rA * 100).toFixed(1), rateB: +(rB * 100).toFixed(1), confidencePct: 0 };
  }
  const pooled = (cA + cB) / (nA + nB);
  const se = Math.sqrt(pooled * (1 - pooled) * (1 / nA + 1 / nB));
  const z = se > 0 ? Math.abs(rB - rA) / se : 0;
  const conf = z >= 2.576 ? 99 : z >= 1.96 ? 95 : z >= 1.645 ? 90 : 50;
  const ready = z >= 1.645;
  return { ready, winner: !ready ? 'Empate' : (rB > rA ? 'Variante B' : 'Variante A'), rateA: +(rA * 100).toFixed(1), rateB: +(rB * 100).toFixed(1), confidencePct: conf };
}

/** Generador 1 -> 10 Piezas Orgánicas desde cualquier tema o guía CrossBox */
export function generate10OrganicAssets({ topic, summary, targetPath = '/crecer', bullets = [], faq = [] }) {
  const cleanTopic = (topic || 'Software para boxes de CrossFit en Ecuador').trim();
  const slug = cleanTopic.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').slice(0, 32) || 'crossbox';
  const campaign = `studio_${slug}`;
  const kp = bullets.length >= 3 ? bullets : [
    'Planes claros en USD desde $25/mes (Emprendedor) y $50/mes (Estándar con Finanzas + Coach IA)',
    'Pagos por transferencia local y factura con RUC en Ecuador + migración asistida gratis en <24h',
    'Activa gratis ($0) Eventos con Boletos QR o Tienda NEXO en crossbox.lat/crecer sin tarjeta',
  ];
  const sum = summary || `Guía práctica para dueños de boxes en Ecuador sobre: ${cleanTopic}.`;
  const [faqQ, faqA] = faq.length >= 2 ? faq : ['¿Cuánto cuesta empezar en CrossBox?', 'Desde $0 en /crecer o $25/mes con 5 días de prueba gratis sin tarjeta.'];

  const igUrl = buildTrackedUtmUrl({ path: targetPath, source: 'instagram', medium: 'organic_social', campaign });
  const liUrl = buildTrackedUtmUrl({ path: targetPath, source: 'linkedin', medium: 'organic_social', campaign });
  const xUrl = buildTrackedUtmUrl({ path: targetPath, source: 'x', medium: 'organic_social', campaign });
  const ttUrl = buildTrackedUtmUrl({ path: '/crecer', source: 'tiktok', medium: 'organic_social', campaign });

  return {
    topic: cleanTopic,
    reelScript: `HOOK (0–3s): Si administras un box de CrossFit en Ecuador, tienes que ver esto sobre "${cleanTopic}".\n\nDESARROLLO (3–25s):\n1) ${kp[0]}\n2) ${kp[1]}\n3) ${kp[2]}\n\nCTA (25–35s): Comenta "BOX" o entra a ${ttUrl} y activa 1 módulo GRATIS ($0).`,
    carouselSlides: [
      `SLIDE 1 (PORTADA): ${cleanTopic} — Guía real en USD para Ecuador`,
      `SLIDE 2 (DOLOR): ${sum}`,
      `SLIDE 3 (CLAVE 1): ${kp[0]}`,
      `SLIDE 4 (CLAVE 2): ${kp[1]}`,
      `SLIDE 5 (FAQ): ${faqQ} → ${faqA}`,
      `SLIDE 6 (CTA): Guarda este post y empieza hoy en $0 → ${igUrl}`,
    ],
    linkedinPost: `Hablando con dueños de boxes en Quito, Guayaquil y Cuenca, este tema sale todas las semanas: ${cleanTopic}.\n\n${sum}\n\n3 claves concretas en USD:\n→ ${kp[0]}\n→ ${kp[1]}\n→ ${kp[2]}\n\nRevisa el análisis completo y la plantilla financiera Excel gratuita aquí:\n${liUrl}\n\n#CrossFitEcuador #SaaSEcuador #EmprendimientoEcuador`,
    xThread: [
      `1/3 ${cleanTopic}\n\n${sum.slice(0, 140)}\n\nHilo rápido con números reales en USD para Ecuador 👇`,
      `2/3 Lo que más impacta tu caja:\n• ${kp[0].slice(0, 100)}\n• ${kp[1].slice(0, 100)}`,
      `3/3 Guía completa + calculadora gratuita USD:\n${xUrl}\n\nO activa un módulo gratis en crossbox.lat/crecer`,
    ],
    stories: [
      `STORY 1 (Encuesta IG): ¿Cómo controlas hoy los pagos y reservas en tu box? [Excel + WhatsApp] / [Software pagado] → ${buildTrackedUtmUrl({ path: '/crossfit/calculadora', source: 'instagram', medium: 'organic_social', campaign })}`,
      `STORY 2 (CTA /crecer): Activa GRATIS ($0) Boletos QR para tu competencia o Tienda NEXO → ${buildTrackedUtmUrl({ path: '/crecer', source: 'instagram', medium: 'organic_social', campaign })}`,
    ],
  };
}

/** Dispara opcionalmente un workflow real de GitHub Actions si el founder configuró su PAT en el navegador */
export async function triggerGithubWorkflowIfConfigured({ githubToken, repo = 'lfarmas4/crossbox-app', workflowFile, inputs = {} }) {
  if (!githubToken || !workflowFile) return { dispatched: false, mode: 'instant_local' };
  const res = await fetch(`https://api.github.com/repos/${repo}/actions/workflows/${workflowFile}/dispatches`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${githubToken.trim()}`,
      Accept: 'application/vnd.github+json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ ref: 'main', inputs }),
  });
  if (!res.ok) throw new Error(`GitHub Actions devolvió HTTP ${res.status}`);
  return { dispatched: true, mode: 'github_actions_cloud' };
}
