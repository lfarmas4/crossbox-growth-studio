import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  Ban,
  BookOpen,
  Bot,
  Check,
  CheckCircle2,
  Circle,
  Copy,
  Download,
  ExternalLink,
  FileSpreadsheet,
  Film,
  FlaskConical,
  Gem,
  LifeBuoy,
  Lock,
  MessageCircle,
  PauseCircle,
  PlayCircle,
  Plus,
  QrCode,
  Radar,
  RefreshCw,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Target,
  Trash2,
  TrendingUp,
  Upload,
  Users,
  X,
  Zap,
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import {
  CADENCE_STEPS,
  COMPETITOR_BATTLECARDS,
  CRM_STAGES,
  CROSSBOX_URL,
  DAILY_OUTREACH_CAP,
  ECUADOR_OBJECTIONS,
  ECUADOR_TRENDS_RADAR,
  ECUADOR_ZONES,
  GEO_PROMPTS_ECUADOR,
  REELS_SCRIPTS_ECUADOR,
  SEED_ECUADOR_LEADS,
  SEO_GUIDE_PRESETS,
  buildTrackedUtmUrl,
  buildWhatsAppLink,
  buildWhatsAppMessage,
  calculateGapSelling,
  computeKpis,
  detectEcTier,
  evaluateAbSignificance,
  generate10OrganicAssets,
  isLeadStale,
  normalizeCsvLeads,
  normalizeEcPhone,
  scoreLeadIcp,
  triggerGithubWorkflowIfConfigured,
} from './engine/studioEngine';
import { auditContentPack } from './engine/auditEngine';
import MonitorAuditTab from './components/MonitorAuditTab';
import SecurityProgramsTab from './components/SecurityProgramsTab';
import MediaStudioTab from './components/MediaStudioTab';

const STORAGE_KEY = 'crossbox_growth_studio_state_v1';
const STUDIO_REPO = 'lfarmas4/crossbox-growth-studio';

const TABS = [
  { id: 'autopilot', label: '🤖 Autopilot', icon: Bot },
  { id: 'monitor', label: '📡 Monitor Live', icon: ShieldCheck },
  { id: 'security', label: '🛡️ Seguridad & Prog.', icon: Lock },
  { id: 'media', label: '🎬 Media & Video', icon: Film },
  { id: 'content', label: '✨ Contenido 1→10', icon: Sparkles },
  { id: 'crm', label: '👥 CRM & WA', icon: Users },
  { id: 'sales', label: '📖 Ventas & Obj.', icon: BookOpen },
  { id: 'funnels', label: '🎯 Embudos & QR', icon: QrCode },
  { id: 'intel', label: '📊 Comp. & GEO', icon: Radar },
];

const AUTOPILOT_BUTTONS = [
  { id: 'prospect_ecuador', label: '🔎 Cazar Boxes EC', desc: 'Busca y prepara prospectos + link directo Google Maps de la ciudad', badge: 'Auto / GH $0', workflow: 'autonomous-ecuador-prospect.yml', icon: Search },
  { id: 'audit_competitors', label: '🕵️ Auditar Competencia', desc: 'Actualiza Battlecard de Wodify, BoxMagic, CrossHero y Ficha Fit', badge: 'Auto / GH $0', workflow: 'competitor-price-watch.yml', icon: Radar },
  { id: 'radar_trends', label: '📈 Radar Tendencias EC', desc: 'Detecta 5 temas virales CrossFit/HYROX Ecuador + hooks', badge: 'Auto / GH $0', workflow: 'autonomous-trend-content.yml', icon: TrendingUp },
  { id: 'generate_seo_pack', label: '✍️ Blog SEO + 10 Piezas', desc: 'Genera pack completo de 10 piezas orgánicas con UTMs al instante', badge: 'Instantáneo', workflow: 'autonomous-trend-content.yml', icon: Sparkles },
  { id: 'launch_ab_experiment', label: '🧪 Lanzar Test A/B', desc: 'Crea experimento A/B de headline con Z-test estadístico', badge: 'Instantáneo', icon: FlaskConical },
  { id: 'launch_city_funnel', label: '🎯 Mini-Embudo Ciudad', desc: 'Crea URL + campaña personalizada para la ciudad seleccionada', badge: 'Instantáneo', icon: Target },
  { id: 'prepare_daily_outreach', label: '⚡ Cola 15 WhatsApps Hoy', desc: 'Prepara cola de aprobación 1-toque con tus mejores leads Tier A', badge: 'Anti-Ban', icon: Zap },
  { id: 'rescue_trials', label: '🛟 Rescatar Trials & SLA', desc: 'Detecta leads estancados >72h y arma mensajes de rescate', badge: 'Auto-SLA', icon: LifeBuoy },
  { id: 'detect_upsells', label: '💎 Upsells & Referidos', desc: 'Arma propuestas de upgrade ($25→$50) y programa 1 mes gratis', badge: 'MRR+', icon: Gem },
];

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch { /* noop */ }
  return {
    autopilotEnabled: true,
    budgetCapUsd: 2.0,
    estimatedSpendUsd: 0.12,
    githubToken: '',
    leads: SEED_ECUADOR_LEADS,
    jobs: [],
    approvals: [],
    funnels: [
      {
        id: 'ab_hero_demo',
        type: 'ab_experiment',
        active: true,
        name: 'Hero Landing Ecuador (A: Coach vs B: Deja Excel $25)',
        stats: { aViews: 64, aConversions: 3, bViews: 66, bConversions: 11 },
      },
    ],
    geoChecks: { 'EC-01': { mentioned: true, citedUrl: true, price25Ok: false } },
    reelsDone: { 'B2B-01': true },
  };
}

export default function App() {
  const [state, setState] = useState(loadInitialState);
  const [activeTab, setActiveTab] = useState('autopilot');
  const [selectedZone, setSelectedZone] = useState('quito');
  const [toast, setToast] = useState('');
  const [showSettings, setShowSettings] = useState(false);

  // Live Monitoring & Active Auditor state (real GitHub Actions + live-telemetry.json + security-audit-report.json)
  const [liveTelemetry, setLiveTelemetry] = useState(null);
  const [securityReport, setSecurityReport] = useState(null);
  const [githubRuns, setGithubRuns] = useState([]);
  const [monitorLoading, setMonitorLoading] = useState(false);
  const [monitorError, setMonitorError] = useState('');

  // Content studio state
  const [contentMode, setContentMode] = useState('preset');
  const [presetSlug, setPresetSlug] = useState(SEO_GUIDE_PRESETS[0].slug);
  const [customTopic, setCustomTopic] = useState('');
  const [copiedKey, setCopiedKey] = useState('');

  // CRM state
  const [crmSearch, setCrmSearch] = useState('');
  const [tierFilter, setTierFilter] = useState('all');
  const [showAddLead, setShowAddLead] = useState(false);
  const [newLead, setNewLead] = useState({ businessName: '', contactName: '', city: 'Quito', phone: '', software: 'excel_whatsapp', segment: 'box_crossfit_funcional', hookNote: '' });

  // Sales calculator + objections
  const [athletes, setAthletes] = useState(75);
  const [avgFee, setAvgFee] = useState(48);
  const [lostPerMonth, setLostPerMonth] = useState(3);
  const [currSoftware, setCurrSoftware] = useState(0);
  const [objFilter, setObjFilter] = useState('');

  // QR / UTM builder
  const [utmPath, setUtmPath] = useState('/crecer');
  const [utmSource, setUtmSource] = useState('field_visit');
  const [utmMedium, setUtmMedium] = useState('qr_offline');
  const [utmCampaign, setUtmCampaign] = useState('quito_valles_2026');
  const [utmRef, setUtmRef] = useState('studio_ec');
  const qrRef = useRef(null);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch { /* noop */ }
  }, [state]);

  const fetchLiveMonitorData = async () => {
    setMonitorLoading(true);
    setMonitorError('');
    try {
      const [telRes, secRes, runsRes] = await Promise.all([
        fetch(`./live-telemetry.json?t=${Date.now()}`).catch(() => null),
        fetch(`./security-audit-report.json?t=${Date.now()}`).catch(() => null),
        fetch(`https://api.github.com/repos/${STUDIO_REPO}/actions/runs?per_page=8`, {
          headers: { Accept: 'application/vnd.github+json' },
        }).catch(() => null),
      ]);
      if (telRes && telRes.ok) {
        setLiveTelemetry(await telRes.json());
      } else {
        setMonitorError('Aún no se cargó live-telemetry.json remoto (se actualiza cada 6h vía GitHub Actions).');
      }
      if (secRes && secRes.ok) {
        setSecurityReport(await secRes.json());
      }
      if (runsRes && runsRes.ok) {
        const data = await runsRes.json();
        setGithubRuns(Array.isArray(data?.workflow_runs) ? data.workflow_runs.slice(0, 8) : []);
      }
    } catch (err) {
      setMonitorError(String(err?.message || err));
    } finally {
      setMonitorLoading(false);
    }
  };

  useEffect(() => {
    fetchLiveMonitorData();
  }, []);

  const kpis = useMemo(() => computeKpis(state.leads), [state.leads]);
  const gapImpact = useMemo(
    () => calculateGapSelling({ athletes, avgFeeUsd: avgFee, monthlyLost: lostPerMonth, currentSoftwareUsd: currSoftware }),
    [athletes, avgFee, lostPerMonth, currSoftware]
  );
  const trackedUrl = useMemo(
    () => buildTrackedUtmUrl({ path: utmPath, source: utmSource, medium: utmMedium, campaign: utmCampaign, ref: utmRef }),
    [utmPath, utmSource, utmMedium, utmCampaign, utmRef]
  );

  const activeContentPack = useMemo(() => {
    if (contentMode === 'custom' && customTopic.trim()) {
      return generate10OrganicAssets({ topic: customTopic.trim() });
    }
    const preset = SEO_GUIDE_PRESETS.find((p) => p.slug === presetSlug) || SEO_GUIDE_PRESETS[0];
    return generate10OrganicAssets({
      topic: preset.title,
      summary: preset.summary,
      targetPath: preset.path,
      bullets: preset.bullets,
      faq: preset.faq,
    });
  }, [contentMode, presetSlug, customTopic]);

  const activeContentAudit = useMemo(
    () => auditContentPack(activeContentPack),
    [activeContentPack]
  );

  const handleDispatchCloudAudit = async () => {
    if (!state.githubToken) {
      window.open(`https://github.com/${STUDIO_REPO}/actions/workflows/autonomous-monitor-and-create.yml`, '_blank', 'noopener,noreferrer');
      showNotice('Abriendo GitHub Actions del Monitor (o configura tu token en Config para dispararlo en 1 toque).');
      return;
    }
    try {
      await triggerGithubWorkflowIfConfigured({
        githubToken: state.githubToken,
        repo: STUDIO_REPO,
        workflowFile: 'autonomous-monitor-and-create.yml',
      });
      showNotice('✅ Auditoría Cloud disparada en GitHub Actions. En ~30s refresca para ver el nuevo reporte.');
    } catch (err) {
      showNotice(`⚠️ Error disparando auditoría cloud: ${err.message}`);
    }
  };

  const copyText = async (key, text) => {
    try { await navigator.clipboard.writeText(text); } catch { /* noop */ }
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(''), 1600);
  };

  const showNotice = (msg) => {
    setToast(msg);
    setTimeout(() => setToast((cur) => (cur === msg ? '' : cur)), 5000);
  };

  // --- 1-BUTTON AUTOPILOT EXECUTION ---
  const handleRunAutopilot = async (btn) => {
    if (!state.autopilotEnabled) return;
    const now = Date.now();
    const zoneLabel = ECUADOR_ZONES.find((z) => z.id === selectedZone)?.label || selectedZone;
    let cloudStatus = 'local_instant';

    if (btn.workflow && state.githubToken) {
      try {
        await triggerGithubWorkflowIfConfigured({
          githubToken: state.githubToken,
          workflowFile: btn.workflow,
          inputs: { zone: selectedZone, job_id: `studio_${now}` },
        });
        cloudStatus = 'github_actions_dispatched';
      } catch (err) {
        showNotice(`⚠️ GitHub Actions: ${err.message}. Ejecutando modo instantáneo local.`);
      }
    }

    let summary = '';
    const newApprovals = [];
    const newFunnels = [];
    const newLeads = [];

    if (btn.id === 'prospect_ecuador') {
      const mapsUrl = `https://www.google.com/maps/search/${encodeURIComponent(`CrossFit ${zoneLabel} Ecuador`)}`;
      newApprovals.push({
        id: `ap_${now}`,
        status: 'pending',
        category: 'prospeccion',
        title: `🔎 Cacería lista en ${zoneLabel}`,
        summary: cloudStatus === 'github_actions_dispatched'
          ? `Workflow GitHub Actions disparado para ${zoneLabel}. También puedes abrir Google Maps directo ahora.`
          : `Búsqueda preparada para ${zoneLabel}. Abre Google Maps o importa tu CSV en la pestaña CRM.`,
        externalUrl: mapsUrl,
      });
      summary = `Cacería ejecutada en ${zoneLabel} (${cloudStatus}).`;
    } else if (btn.id === 'audit_competitors') {
      newApprovals.push({
        id: `ap_${now}`,
        status: 'pending',
        category: 'competencia',
        title: '🕵️ Battlecard 6 Competidores Ecuador Actualizado',
        summary: 'Wodify ($99–$399), BoxMagic (~$40+), CrossHero, AimHarder, Fitco y Ficha Fit listos en pestaña Comp. & GEO.',
      });
      summary = 'Auditoría de 6 competidores Ecuador completada.';
    } else if (btn.id === 'radar_trends') {
      const top = ECUADOR_TRENDS_RADAR[0];
      newApprovals.push({
        id: `ap_${now}`,
        status: 'pending',
        category: 'tendencias',
        title: `📈 Tendencia #1 EC: ${top.trend}`,
        summary: `Hook sugerido: "${top.hook}"`,
      });
      summary = `Radar detectó ${ECUADOR_TRENDS_RADAR.length} tendencias activas en Ecuador.`;
    } else if (btn.id === 'generate_seo_pack') {
      setActiveTab('content');
      summary = 'Pack de 10 piezas orgánicas con UTMs listo en ✨ Contenido 1→10.';
    } else if (btn.id === 'launch_ab_experiment') {
      newFunnels.push({
        id: `ab_${now}`,
        type: 'ab_experiment',
        active: true,
        name: `Test A/B ${zoneLabel}: Precio $25 vs Ahorro $1,200`,
        stats: { aViews: 0, aConversions: 0, bViews: 0, bConversions: 0 },
      });
      summary = `Experimento A/B creado para ${zoneLabel}.`;
    } else if (btn.id === 'launch_city_funnel') {
      const url = `${CROSSBOX_URL}/crossfit?city=${selectedZone}&utm_source=studio&utm_medium=organic_social&utm_campaign=city_${selectedZone}`;
      newFunnels.push({
        id: `city_${now}`,
        type: 'city_funnel',
        active: true,
        name: `Mini-Embudo ${zoneLabel}`,
        url,
      });
      newApprovals.push({
        id: `ap_${now}`,
        status: 'pending',
        category: 'embudo',
        title: `🎯 Mini-Embudo listo para ${zoneLabel}`,
        summary: url,
        externalUrl: url,
      });
      summary = `Mini-embudo ${zoneLabel} publicado (${url}).`;
    } else if (btn.id === 'prepare_daily_outreach') {
      const topLeads = state.leads.filter((l) => !l.doNotContact && l.stage !== 'won').slice(0, 5);
      topLeads.forEach((l, i) => {
        newApprovals.push({
          id: `ap_${now}_${i}`,
          status: 'pending',
          category: 'whatsapp_1on1',
          title: `WhatsApp ${l.cadenceStep || 'D0'} → ${l.businessName}`,
          summary: `${l.city} · ICP ${l.icpScore} · ${l.software}`,
          phone: l.phoneE164,
          leadId: l.id,
          suggestedMessage: buildWhatsAppMessage(l, l.cadenceStep || 'D0'),
        });
      });
      summary = `${topLeads.length} mensajes 1-a-1 listos en tu bandeja de aprobación.`;
    } else if (btn.id === 'rescue_trials') {
      const stale = state.leads.filter((l) => isLeadStale(l));
      (stale.length ? stale : state.leads.slice(0, 1)).forEach((l, i) => {
        newApprovals.push({
          id: `ap_${now}_${i}`,
          status: 'pending',
          category: 'rescate_sla',
          title: `🛟 Rescate SLA >72h: ${l.businessName}`,
          summary: `Enviar plantilla Excel USD gratis o puerta /crecer ($0).`,
          phone: l.phoneE164,
          leadId: l.id,
          suggestedMessage: buildWhatsAppMessage(l, 'D3'),
        });
      });
      summary = `Generadas alertas de rescate de trials / SLA >72h.`;
    } else if (btn.id === 'detect_upsells') {
      newApprovals.push({
        id: `ap_${now}`,
        status: 'pending',
        category: 'upsell_referido',
        title: '💎 Propuesta Referido (1 mes gratis · ROI 12x)',
        summary: 'Enviar a boxes activos felices en Ecuador (ej. Tandem San Rafael) para duplicar cierres con CAC $0.',
        suggestedMessage: 'Hola! Que gusto ver a tu box tan activo en CrossBox. Si conoces a otro dueño de box en Ecuador que siga en Excel o pagando caro afuera, por cada box que se sume te regalamos 1 mes gratis en tu plan.',
      });
      summary = 'Tarjeta de Upsell / Referido añadida a tu bandeja.';
    }

    setState((prev) => ({
      ...prev,
      leads: [...newLeads, ...prev.leads],
      funnels: [...newFunnels, ...prev.funnels],
      approvals: [...newApprovals, ...prev.approvals].slice(0, 40),
      jobs: [{ id: `job_${now}`, action: btn.label, status: cloudStatus, summary, at: new Date(now).toLocaleTimeString('es-EC') }, ...prev.jobs].slice(0, 20),
    }));
    showNotice(`✅ ${summary}`);
  };

  const handleApproveCard = (item) => {
    if (item.suggestedMessage) {
      window.open(buildWhatsAppLink(item.phone || '', item.suggestedMessage), '_blank', 'noopener,noreferrer');
    } else if (item.externalUrl) {
      window.open(item.externalUrl, '_blank', 'noopener,noreferrer');
    }
    setState((prev) => ({
      ...prev,
      approvals: prev.approvals.map((a) => (a.id === item.id ? { ...a, status: 'approved' } : a)),
      leads: item.leadId
        ? prev.leads.map((l) => (l.id === item.leadId ? { ...l, stage: l.stage === 'mapped' ? 'contacted' : l.stage, touchCount: (l.touchCount || 0) + 1, lastContactAtMs: Date.now() } : l))
        : prev.leads,
    }));
  };

  const handleDiscardCard = (id) => {
    setState((prev) => ({
      ...prev,
      approvals: prev.approvals.map((a) => (a.id === id ? { ...a, status: 'rejected' } : a)),
    }));
  };

  const handleCsvUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const existing = new Set(state.leads.map((l) => l.phoneE164 || l.businessName.toLowerCase()));
    const imported = normalizeCsvLeads(text, existing);
    setState((prev) => ({ ...prev, leads: [...imported, ...prev.leads] }));
    showNotice(imported.length ? `✅ Importados ${imported.length} prospectos nuevos normalizados +593.` : 'Sin prospectos nuevos en el CSV.');
    e.target.value = '';
  };

  const handleAddLead = (e) => {
    e.preventDefault();
    if (!newLead.businessName.trim()) return;
    const phoneE164 = normalizeEcPhone(newLead.phone);
    const tier = detectEcTier(newLead.city);
    const draft = {
      id: `lead_${Date.now()}`,
      businessName: newLead.businessName.trim(),
      contactName: newLead.contactName.trim(),
      city: newLead.city.trim() || 'Quito',
      phoneE164,
      segment: newLead.segment,
      tier,
      reviewCount: 30,
      software: newLead.software,
      stage: 'mapped',
      cadenceStep: 'D0',
      hookNote: newLead.hookNote.trim(),
      estimatedMrr: newLead.segment === 'tienda_nexo' ? 25 : 50,
      touchCount: 0,
      lastContactAtMs: 0,
      doNotContact: false,
    };
    draft.icpScore = scoreLeadIcp(draft);
    draft.priorityBand = draft.icpScore >= 70 ? 'A' : draft.icpScore >= 50 ? 'B' : 'C';
    draft.cadence = draft.segment === 'tienda_nexo' ? 'tienda_nexo' : ['wodify', 'boxmagic', 'crosshero', 'aimharder', 'fitco', 'fichafit'].includes(draft.software) ? 'switch_software' : 'excel_whatsapp';
    setState((prev) => ({ ...prev, leads: [draft, ...prev.leads] }));
    setNewLead({ businessName: '', contactName: '', city: 'Quito', phone: '', software: 'excel_whatsapp', segment: 'box_crossfit_funcional', hookNote: '' });
    setShowAddLead(false);
    showNotice(`✅ Prospecto "${draft.businessName}" guardado (ICP ${draft.icpScore}).`);
  };

  const exportBackupJson = () => {
    const safe = { ...state, githubToken: '' }; // nunca exportar el PAT en backup JSON
    const blob = new Blob([JSON.stringify(safe, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `crossbox-growth-studio-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const downloadQrSvg = () => {
    const svg = qrRef.current?.querySelector('svg');
    if (!svg) return;
    const blob = new Blob([svg.outerHTML], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `crossbox-qr-${utmSource}-${utmCampaign}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const pendingApprovals = state.approvals.filter((a) => a.status === 'pending');
  const filteredLeads = state.leads.filter((l) => {
    if (tierFilter === 'stores' && l.segment !== 'tienda_nexo') return false;
    if (['1', '2', '3'].includes(tierFilter) && String(l.tier) !== tierFilter) return false;
    if (!crmSearch.trim()) return true;
    return `${l.businessName} ${l.contactName || ''} ${l.city} ${l.software}`.toLowerCase().includes(crmSearch.toLowerCase());
  });
  const filteredObjections = ECUADOR_OBJECTIONS.filter((o) =>
    !objFilter.trim() || `${o.tag} ${o.objection} ${o.reply}`.toLowerCase().includes(objFilter.toLowerCase())
  );
  const geoMentioned = GEO_PROMPTS_ECUADOR.filter((p) => state.geoChecks[p.id]?.mentioned).length;

  return (
    <div className="min-h-screen bg-zinc-950 text-white pb-20">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-zinc-800/80 bg-zinc-950/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-lime-400 font-black text-black shadow-lg shadow-lime-400/20">
              CB
            </div>
            <div>
              <h1 className="text-sm font-black tracking-tight text-white sm:text-base">CrossBox Growth Studio</h1>
              <p className="text-[10px] font-bold uppercase tracking-wider text-lime-400">App Independiente · Ecuador $0 Ads</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {liveTelemetry?.health && (
              <button
                type="button"
                onClick={() => setActiveTab('monitor')}
                className="hidden items-center gap-1.5 rounded-lg border border-lime-500/35 bg-lime-500/10 px-2.5 py-1.5 text-xs font-black text-lime-300 hover:bg-lime-500/20 md:inline-flex"
              >
                <ShieldCheck size={13} /> Salud {liveTelemetry.health.overall}/100
              </button>
            )}
            {securityReport?.summary && (
              <button
                type="button"
                onClick={() => setActiveTab('security')}
                className="hidden items-center gap-1.5 rounded-lg border border-amber-500/35 bg-amber-500/10 px-2.5 py-1.5 text-xs font-black text-amber-300 hover:bg-amber-500/20 lg:inline-flex"
              >
                <Lock size={13} /> Sec {securityReport.summary.overallScore}%
              </button>
            )}
            <button
              type="button"
              onClick={exportBackupJson}
              title="Descargar respaldo JSON"
              className="hidden items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs font-bold text-zinc-300 hover:border-lime-400 hover:text-white sm:inline-flex"
            >
              <Download size={13} /> Respaldo
            </button>
            <button
              type="button"
              onClick={() => setShowSettings((v) => !v)}
              aria-label="Configuración"
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs font-bold text-zinc-300 hover:border-lime-400 hover:text-white"
            >
              <Settings size={14} /> <span className="hidden sm:inline">Config</span>
            </button>
          </div>
        </div>

        {/* Tab Strip */}
        <nav className="mx-auto flex max-w-6xl gap-1.5 overflow-x-auto px-4 pb-3">
          {TABS.map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-black transition ${
                  active ? 'bg-lime-400 text-black shadow-md shadow-lime-400/20' : 'border border-zinc-800 bg-zinc-900 text-zinc-300 hover:text-white'
                }`}
              >
                <Icon size={13} /> {t.label}
                {t.id === 'autopilot' && pendingApprovals.length > 0 && (
                  <span className={`rounded-full px-1.5 py-0.5 text-[10px] font-black ${active ? 'bg-black text-lime-400' : 'bg-amber-400 text-black'}`}>
                    {pendingApprovals.length}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 space-y-6">
        {/* Settings Drawer */}
        {showSettings && (
          <section className="rounded-2xl border border-lime-400/30 bg-zinc-900 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-black text-lime-300">⚙️ Configuración Local (Privado en tu navegador)</h2>
              <button type="button" onClick={() => setShowSettings(false)} className="text-zinc-400 hover:text-white"><X size={16} /></button>
            </div>
            <label className="block text-xs text-zinc-300">
              GitHub Fine-Grained Token opcional (solo permiso Actions: write sobre <code>lfarmas4/crossbox-app</code> para disparar workflows reales en la nube):
              <input
                type="password"
                value={state.githubToken}
                onChange={(e) => setState((p) => ({ ...p, githubToken: e.target.value }))}
                placeholder="github_pat_... (opcional; se guarda solo en tu celular/PC)"
                className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-xs text-white"
              />
            </label>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => { setState((p) => ({ ...p, leads: SEED_ECUADOR_LEADS })); showNotice('Datos de ejemplo Ecuador restaurados.'); }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-xs font-bold text-white hover:border-lime-400"
              >
                <RefreshCw size={13} /> Restaurar Demo Ecuador
              </button>
              <button
                type="button"
                onClick={exportBackupJson}
                className="inline-flex items-center gap-1.5 rounded-lg bg-lime-400 px-3 py-2 text-xs font-black text-black"
              >
                <Download size={13} /> Exportar Backup JSON
              </button>
            </div>
          </section>
        )}

        {toast && (
          <div role="status" className="rounded-xl border border-lime-400/40 bg-lime-400/10 px-4 py-3 text-xs font-bold text-lime-200">
            {toast}
          </div>
        )}

        {/* ======================== TAB 1: AUTOPILOT 1-BOTÓN ======================== */}
        {activeTab === 'autopilot' && (
          <div className="space-y-6">
            <section className={`rounded-2xl border p-5 ${state.autopilotEnabled ? 'border-lime-500/35 bg-zinc-900/80' : 'border-red-500/50 bg-red-950/20'}`}>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-black uppercase ${state.autopilotEnabled ? 'bg-lime-400 text-black' : 'bg-red-500 text-white'}`}>
                      <Activity size={12} /> {state.autopilotEnabled ? 'AUTOPILOT ACTIVO' : 'PAUSADO (KILL-SWITCH)'}
                    </span>
                    <span className="rounded-full border border-zinc-700 bg-zinc-950 px-3 py-1 text-[11px] font-bold text-zinc-300">
                      Costo Cloud: ${state.estimatedSpendUsd.toFixed(2)} / ${state.budgetCapUsd.toFixed(2)} USD
                    </span>
                    <span className="rounded-full border border-zinc-700 bg-zinc-950 px-3 py-1 text-[11px] font-bold text-lime-300">
                      {state.githubToken ? 'Cloud GitHub Conectado' : 'Modo Instantáneo Browser'}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-zinc-400">
                    Presiona cualquier botón abajo para generar contenido, embudos, colas de WhatsApp o disparar búsquedas en Ecuador.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setState((p) => ({ ...p, autopilotEnabled: !p.autopilotEnabled }))}
                  className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-black ${
                    state.autopilotEnabled ? 'border border-red-500/40 bg-red-500/15 text-red-300 hover:bg-red-500 hover:text-white' : 'bg-lime-400 text-black'
                  }`}
                >
                  {state.autopilotEnabled ? <><PauseCircle size={15} /> 🛑 Pausa Global (Kill-Switch)</> : <><PlayCircle size={15} /> ▶️ Reanudar Autopilot</>}
                </button>
              </div>
            </section>

            <section className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-base font-black text-white">Botones Automáticos de 1 Toque</h2>
                <label className="flex items-center gap-2 text-xs font-bold text-zinc-300">
                  Ciudad:
                  <select
                    aria-label="Ciudad Ecuador"
                    value={selectedZone}
                    onChange={(e) => setSelectedZone(e.target.value)}
                    className="rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-2 text-xs font-bold text-lime-300"
                  >
                    {ECUADOR_ZONES.map((z) => <option key={z.id} value={z.id}>{z.label}</option>)}
                  </select>
                </label>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {AUTOPILOT_BUTTONS.map((btn) => {
                  const Icon = btn.icon;
                  return (
                    <button
                      key={btn.id}
                      type="button"
                      disabled={!state.autopilotEnabled}
                      onClick={() => handleRunAutopilot(btn)}
                      className="group flex flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-950 p-4 text-left transition active:scale-[0.98] enabled:hover:border-lime-400/60 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <div className="flex w-full items-start justify-between">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-900 text-lime-400 group-hover:bg-lime-400 group-hover:text-black transition">
                          <Icon size={18} />
                        </span>
                        <span className="rounded bg-zinc-900 px-2 py-0.5 text-[10px] font-black text-zinc-400">{btn.badge}</span>
                      </div>
                      <div className="mt-3">
                        <p className="text-sm font-black text-white">{btn.label}</p>
                        <p className="mt-1 text-xs text-zinc-400">{btn.desc}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Approval Queue */}
            <section className="rounded-2xl border border-amber-500/25 bg-zinc-900/70 p-5">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-black text-white">Bandeja de Aprobación 1-Toque (Human-in-the-Loop)</h2>
                <span className="rounded-full bg-amber-400 px-3 py-1 text-xs font-black text-black">{pendingApprovals.length} pendientes</span>
              </div>
              {pendingApprovals.length === 0 ? (
                <p className="mt-3 rounded-xl border border-dashed border-zinc-800 bg-zinc-950 p-5 text-center text-xs text-zinc-400">
                  Toca <strong>⚡ Cola 15 WhatsApps Hoy</strong> o <strong>🔎 Cazar Boxes EC</strong> arriba para generar acciones listas para aprobar en 1 toque.
                </p>
              ) : (
                <div className="mt-4 space-y-3">
                  {pendingApprovals.map((item) => (
                    <article key={item.id} className="rounded-xl border border-zinc-800 bg-zinc-950 p-4">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="max-w-2xl">
                          <span className="rounded bg-amber-500/20 px-2 py-0.5 text-[10px] font-black uppercase text-amber-300">{item.category}</span>
                          <h3 className="mt-1 text-sm font-black text-white">{item.title}</h3>
                          <p className="mt-1 text-xs text-zinc-400">{item.summary}</p>
                          {item.suggestedMessage && (
                            <p className="mt-2 rounded-lg border border-zinc-800 bg-zinc-900 p-2.5 text-xs text-zinc-200">&ldquo;{item.suggestedMessage}&rdquo;</p>
                          )}
                        </div>
                        <div className="flex gap-2">
                          <button type="button" onClick={() => handleApproveCard(item)} className="inline-flex items-center gap-1 rounded-xl bg-lime-400 px-3.5 py-2 text-xs font-black text-black hover:bg-lime-300">
                            {item.suggestedMessage ? <MessageCircle size={13} /> : <Check size={13} />} Aprobar
                          </button>
                          <button type="button" onClick={() => handleDiscardCard(item.id)} className="inline-flex items-center gap-1 rounded-xl border border-zinc-700 px-3 py-2 text-xs font-bold text-zinc-300 hover:border-red-500 hover:text-red-300">
                            <X size={13} /> Descartar
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>

            {/* Active Funnels & Jobs */}
            <div className="grid gap-4 lg:grid-cols-2">
              <section className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5">
                <h3 className="text-xs font-black uppercase tracking-wider text-sky-400">Embudos &amp; Tests A/B Activos (Z-Test)</h3>
                <div className="mt-3 space-y-2">
                  {state.funnels.map((f) => {
                    const ab = f.type === 'ab_experiment' ? evaluateAbSignificance(f.stats || {}) : null;
                    return (
                      <div key={f.id} className="rounded-xl border border-zinc-800 bg-zinc-950 p-3 text-xs">
                        <p className="font-black text-white">{f.name}</p>
                        {ab && <p className="mt-1 text-zinc-400">A: {ab.rateA}% vs B: {ab.rateB}% · Ganador: <strong className="text-lime-300">{ab.winner}</strong> ({ab.confidencePct}% conf.)</p>}
                        {f.url && <p className="mt-1 break-all font-mono text-[11px] text-lime-300">{f.url}</p>}
                      </div>
                    );
                  })}
                </div>
              </section>
              <section className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5">
                <h3 className="text-xs font-black uppercase tracking-wider text-purple-300">Registro de Ejecuciones en Vivo</h3>
                {state.jobs.length === 0 ? (
                  <p className="mt-3 text-xs text-zinc-400">Cada botón que presiones quedará registrado aquí.</p>
                ) : (
                  <div className="mt-3 space-y-2">
                    {state.jobs.slice(0, 6).map((j) => (
                      <div key={j.id} className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs">
                        <div>
                          <p className="font-bold text-white">{j.action} <span className="text-zinc-500">· {j.at}</span></p>
                          <p className="text-[11px] text-zinc-400">{j.summary}</p>
                        </div>
                        <span className="rounded bg-lime-500/20 px-2 py-0.5 text-[10px] font-black text-lime-300">{j.status}</span>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </div>
          </div>
        )}

        {/* ======================== TAB 2: MONITOR & AUDITORÍA EN VIVO ======================== */}
        {activeTab === 'monitor' && (
          <MonitorAuditTab
            telemetry={liveTelemetry}
            githubRuns={githubRuns}
            loading={monitorLoading}
            error={monitorError}
            onRefresh={fetchLiveMonitorData}
            onDispatchCloudAudit={handleDispatchCloudAudit}
            hasGithubToken={Boolean(state.githubToken)}
            copiedKey={copiedKey}
            onCopy={copyText}
          />
        )}

        {/* ======================== TAB 3: SEGURIDAD CONTRASTADA & PROGRAMAS ======================== */}
        {activeTab === 'security' && (
          <SecurityProgramsTab
            report={securityReport}
            loading={monitorLoading}
            onRefresh={fetchLiveMonitorData}
            copiedKey={copiedKey}
            onCopy={copyText}
          />
        )}

        {/* ======================== TAB 4: MEDIA, VIDEOS MP4 & CARRUSELES ======================== */}
        {activeTab === 'media' && (
          <MediaStudioTab
            copiedKey={copiedKey}
            onCopy={copyText}
          />
        )}

        {/* ======================== TAB 4: CREADOR DE CONTENIDO 1→10 ======================== */}
        {activeTab === 'content' && (
          <div className="space-y-6">
            <section className="rounded-2xl border border-lime-500/30 bg-zinc-900/70 p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-black uppercase tracking-wider text-lime-400">Fábrica de Contenido Orgánico CrossBox (1 Idea → 10 Piezas)</p>
                  <h2 className="text-lg font-black text-white">Elige una guía SEO o escribe cualquier tema y obtén toda tu semana lista</h2>
                </div>
                <div className="flex gap-2">
                  <button type="button" onClick={() => setContentMode('preset')} className={`rounded-lg px-3 py-1.5 text-xs font-black ${contentMode === 'preset' ? 'bg-lime-400 text-black' : 'bg-zinc-800 text-zinc-300'}`}>Guías CrossBox</button>
                  <button type="button" onClick={() => setContentMode('custom')} className={`rounded-lg px-3 py-1.5 text-xs font-black ${contentMode === 'custom' ? 'bg-lime-400 text-black' : 'bg-zinc-800 text-zinc-300'}`}>Tema Libre</button>
                </div>
              </div>

              {contentMode === 'preset' ? (
                <select
                  aria-label="Seleccionar guía CrossBox"
                  value={presetSlug}
                  onChange={(e) => setPresetSlug(e.target.value)}
                  className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-2.5 text-xs font-bold text-white"
                >
                  {SEO_GUIDE_PRESETS.map((g) => <option key={g.slug} value={g.slug}>{g.title}</option>)}
                </select>
              ) : (
                <input
                  type="text"
                  value={customTopic}
                  onChange={(e) => setCustomTopic(e.target.value)}
                  placeholder="Escribe un tema (ej. Cómo organizar un HYROX en Quito sin Excel)..."
                  className="w-full rounded-xl border border-lime-400/40 bg-zinc-950 px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none"
                />
              )}

              {/* Live OSP + Promptfoo Quality Gate Badge */}
              <div className={`rounded-xl border p-3.5 text-xs ${activeContentAudit.verdict === 'PASS' ? 'border-lime-500/35 bg-lime-500/10' : 'border-amber-500/40 bg-amber-500/10'}`}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-black text-white">
                    <ShieldCheck size={14} className={activeContentAudit.verdict === 'PASS' ? 'text-lime-400' : 'text-amber-400'} />
                    Auditor Activo OSP + Promptfoo: {activeContentAudit.score}/100 ({activeContentAudit.verdict})
                  </span>
                  <span className="text-[11px] font-bold text-zinc-300">
                    {activeContentAudit.passedCount}/{activeContentAudit.totalChecks} controles OK · {activeContentAudit.metrics.trackedUtmLinks} UTMs · Reel {activeContentAudit.metrics.reelWords}w
                  </span>
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {activeContentAudit.checks.map((c) => (
                    <span
                      key={c.code}
                      className={`rounded px-2 py-0.5 text-[10px] font-black ${c.passed ? 'bg-lime-500/20 text-lime-200' : 'bg-red-500/25 text-red-200'}`}
                    >
                      {c.passed ? '✓' : '✗'} {c.code}
                    </span>
                  ))}
                </div>
                {activeContentAudit.fixes.length > 0 && (
                  <p className="mt-2 text-[11px] text-amber-200">Mejora sugerida: {activeContentAudit.fixes.join(' · ')}</p>
                )}
              </div>

              <div className="grid gap-4 lg:grid-cols-2">
                <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-black uppercase text-lime-300">1. Guion Reel / TikTok (35s)</h3>
                    <button type="button" onClick={() => copyText('reel', activeContentPack.reelScript)} className="inline-flex items-center gap-1 rounded-lg border border-zinc-700 px-2.5 py-1 text-[11px] font-bold">
                      {copiedKey === 'reel' ? <><Check size={12} /> Copiado</> : <><Copy size={12} /> Copiar</>}
                    </button>
                  </div>
                  <pre className="mt-2 whitespace-pre-wrap font-sans text-xs leading-6 text-zinc-300">{activeContentPack.reelScript}</pre>
                </div>

                <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-black uppercase text-sky-300">2. Post LinkedIn (Founder Ecuador)</h3>
                    <button type="button" onClick={() => copyText('li', activeContentPack.linkedinPost)} className="inline-flex items-center gap-1 rounded-lg border border-zinc-700 px-2.5 py-1 text-[11px] font-bold">
                      {copiedKey === 'li' ? <><Check size={12} /> Copiado</> : <><Copy size={12} /> Copiar</>}
                    </button>
                  </div>
                  <pre className="mt-2 whitespace-pre-wrap font-sans text-xs leading-6 text-zinc-300">{activeContentPack.linkedinPost}</pre>
                </div>

                <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-black uppercase text-pink-300">3. Carrusel Instagram (6 Láminas)</h3>
                    <button type="button" onClick={() => copyText('car', activeContentPack.carouselSlides.join('\n'))} className="inline-flex items-center gap-1 rounded-lg border border-zinc-700 px-2.5 py-1 text-[11px] font-bold">
                      {copiedKey === 'car' ? <><Check size={12} /> Copiado</> : <><Copy size={12} /> Copiar 6</>}
                    </button>
                  </div>
                  <ul className="mt-2 space-y-1.5 text-xs text-zinc-300">
                    {activeContentPack.carouselSlides.map((s, i) => <li key={i} className="rounded bg-zinc-900 px-2.5 py-1.5">{s}</li>)}
                  </ul>
                </div>

                <div className="space-y-2 rounded-xl border border-zinc-800 bg-zinc-950 p-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-black uppercase text-amber-300">4. Hilo X (3) + 2 IG Stories</h3>
                    <button type="button" onClick={() => copyText('xs', [...activeContentPack.xThread, ...activeContentPack.stories].join('\n\n'))} className="inline-flex items-center gap-1 rounded-lg border border-zinc-700 px-2.5 py-1 text-[11px] font-bold">
                      {copiedKey === 'xs' ? <><Check size={12} /> Copiado</> : <><Copy size={12} /> Copiar todo</>}
                    </button>
                  </div>
                  {activeContentPack.xThread.map((t, i) => <p key={i} className="rounded bg-zinc-900 p-2 text-xs text-zinc-300">{t}</p>)}
                  {activeContentPack.stories.map((st, i) => <p key={i} className="rounded border border-lime-500/20 bg-lime-500/5 p-2 text-xs text-lime-200">{st}</p>)}
                </div>
              </div>
            </section>

            {/* 12 Reels Checklist */}
            <section className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5">
              <div className="flex items-center justify-between">
                <h3 className="inline-flex items-center gap-1.5 text-sm font-black text-white"><Film size={15} className="text-lime-400" /> Banco de 12 Reels/TikToks Ecuador</h3>
                <span className="text-xs font-black text-lime-300">{REELS_SCRIPTS_ECUADOR.filter((r) => state.reelsDone[r.id]).length}/12 grabados</span>
              </div>
              <div className="mt-3 grid gap-2.5 md:grid-cols-2">
                {REELS_SCRIPTS_ECUADOR.map((r) => {
                  const done = Boolean(state.reelsDone[r.id]);
                  return (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setState((p) => ({ ...p, reelsDone: { ...p.reelsDone, [r.id]: !done } }))}
                      className={`flex items-start gap-2.5 rounded-xl border p-3 text-left ${done ? 'border-lime-500/40 bg-lime-500/10' : 'border-zinc-800 bg-zinc-950'}`}
                    >
                      {done ? <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-lime-400" /> : <Circle size={16} className="mt-0.5 shrink-0 text-zinc-600" />}
                      <div>
                        <p className={`text-xs font-bold ${done ? 'line-through text-zinc-400' : 'text-white'}`}>{r.id} · {r.title}</p>
                        <p className="mt-0.5 text-[11px] text-zinc-400">Hook: {r.hook}</p>
                        <p className="text-[11px] font-semibold text-emerald-400">CTA: {r.cta}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* ======================== TAB 3: CRM & WHATSAPP ======================== */}
        {activeTab === 'crm' && (
          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
              <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-3.5"><p className="text-[10px] font-bold uppercase text-zinc-400">Mapeados</p><p className="text-2xl font-black">{kpis.totalMapped}</p></div>
              <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-3.5"><p className="text-[10px] font-bold uppercase text-zinc-400">Cupo Hoy</p><p className="text-2xl font-black">{kpis.contactedToday}/{DAILY_OUTREACH_CAP}</p></div>
              <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-3.5"><p className="text-[10px] font-bold uppercase text-zinc-400">Respuesta</p><p className="text-2xl font-black text-amber-400">{kpis.responseRate}%</p></div>
              <div className="rounded-xl border border-lime-500/30 bg-lime-500/10 p-3.5"><p className="text-[10px] font-bold uppercase text-lime-300">MRR Ganado</p><p className="text-2xl font-black text-lime-300">${kpis.mrrUsd}</p></div>
              <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-3.5"><p className="text-[10px] font-bold uppercase text-zinc-400">SLA &gt;72h</p><p className="text-2xl font-black text-red-400">{kpis.staleCount}</p></div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-zinc-800 bg-zinc-900/70 p-3.5">
              <div className="flex flex-wrap gap-2">
                <input value={crmSearch} onChange={(e) => setCrmSearch(e.target.value)} placeholder="Buscar box o ciudad..." className="rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-xs text-white" />
                <select value={tierFilter} onChange={(e) => setTierFilter(e.target.value)} className="rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-xs text-white">
                  <option value="all">Todo Ecuador</option>
                  <option value="1">Tier 1: Quito &amp; Valles</option>
                  <option value="2">Tier 2: GYE / Cuenca</option>
                  <option value="3">Tier 3: Resto EC</option>
                  <option value="stores">Tiendas NEXO</option>
                </select>
              </div>
              <div className="flex gap-2">
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-xs font-bold hover:border-lime-400">
                  <Upload size={13} /> Importar CSV Maps
                  <input type="file" accept=".csv,text/csv" onChange={handleCsvUpload} className="hidden" />
                </label>
                <button type="button" onClick={() => setShowAddLead((v) => !v)} className="inline-flex items-center gap-1 rounded-lg bg-lime-400 px-3 py-2 text-xs font-black text-black">
                  <Plus size={14} /> Nuevo Box
                </button>
              </div>
            </div>

            {showAddLead && (
              <form onSubmit={handleAddLead} className="grid gap-2.5 rounded-xl border border-lime-500/30 bg-zinc-900 p-4 sm:grid-cols-3">
                <input required placeholder="Nombre Box / Tienda *" value={newLead.businessName} onChange={(e) => setNewLead((p) => ({ ...p, businessName: e.target.value }))} className="rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-xs text-white" />
                <input placeholder="Contacto" value={newLead.contactName} onChange={(e) => setNewLead((p) => ({ ...p, contactName: e.target.value }))} className="rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-xs text-white" />
                <input placeholder="Ciudad (ej. Cuenca)" value={newLead.city} onChange={(e) => setNewLead((p) => ({ ...p, city: e.target.value }))} className="rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-xs text-white" />
                <input placeholder="WhatsApp (ej. 0991234567)" value={newLead.phone} onChange={(e) => setNewLead((p) => ({ ...p, phone: e.target.value }))} className="rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-xs text-white" />
                <select value={newLead.software} onChange={(e) => setNewLead((p) => ({ ...p, software: e.target.value }))} className="rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-xs text-white">
                  <option value="excel_whatsapp">Excel / WhatsApp</option>
                  <option value="wodify">Wodify</option>
                  <option value="boxmagic">BoxMagic</option>
                  <option value="crosshero">CrossHero</option>
                  <option value="aimharder">AimHarder</option>
                </select>
                <button type="submit" className="rounded-lg bg-lime-400 px-3 py-2 text-xs font-black text-black">Guardar Prospecto</button>
              </form>
            )}

            <div className="space-y-3">
              {filteredLeads.map((lead) => {
                const stale = isLeadStale(lead);
                const msg = buildWhatsAppMessage(lead, lead.cadenceStep || 'D0');
                return (
                  <article key={lead.id} className={`rounded-xl border p-4 ${lead.doNotContact ? 'border-red-900/50 bg-red-950/10 opacity-60' : 'border-zinc-800 bg-zinc-900/70'}`}>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="rounded bg-lime-400 px-2 py-0.5 text-[10px] font-black text-black">ICP {lead.icpScore}</span>
                          <span className="rounded bg-zinc-800 px-2 py-0.5 text-[10px] font-bold text-zinc-300">Tier {lead.tier} · {lead.city}</span>
                          <span className="rounded bg-zinc-800 px-2 py-0.5 text-[10px] font-bold uppercase text-sky-300">{lead.software}</span>
                          {stale && <span className="inline-flex items-center gap-1 rounded bg-amber-500/20 px-2 py-0.5 text-[10px] font-black text-amber-300"><AlertTriangle size={10} /> SLA &gt;72h</span>}
                        </div>
                        <h3 className="mt-1 text-sm font-black text-white">{lead.businessName}</h3>
                        <p className="text-xs text-zinc-400">{lead.phoneE164 || 'Sin teléfono'} · Toques: {lead.touchCount || 0}</p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <select
                          value={lead.stage}
                          onChange={(e) => setState((p) => ({ ...p, leads: p.leads.map((x) => (x.id === lead.id ? { ...x, stage: e.target.value } : x)) }))}
                          className="rounded-lg border border-zinc-700 bg-zinc-950 px-2 py-1.5 text-xs font-bold text-white"
                        >
                          {CRM_STAGES.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
                        </select>
                        <select
                          value={lead.cadenceStep || 'D0'}
                          onChange={(e) => setState((p) => ({ ...p, leads: p.leads.map((x) => (x.id === lead.id ? { ...x, cadenceStep: e.target.value } : x)) }))}
                          className="rounded-lg border border-zinc-700 bg-zinc-950 px-2 py-1.5 text-xs font-bold text-lime-300"
                        >
                          {CADENCE_STEPS.map((st) => <option key={st} value={st}>{st}</option>)}
                        </select>
                        {!lead.doNotContact && (
                          <button
                            type="button"
                            onClick={() => {
                              window.open(buildWhatsAppLink(lead.phoneE164, msg), '_blank', 'noopener,noreferrer');
                              setState((p) => ({
                                ...p,
                                leads: p.leads.map((x) => (x.id === lead.id ? { ...x, stage: x.stage === 'mapped' ? 'contacted' : x.stage, touchCount: (x.touchCount || 0) + 1, lastContactAtMs: Date.now() } : x)),
                              }));
                            }}
                            className="inline-flex items-center gap-1 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-black text-black hover:bg-emerald-400"
                          >
                            <MessageCircle size={13} /> WhatsApp
                          </button>
                        )}
                        <button type="button" title="Opt-out LOPDP" onClick={() => setState((p) => ({ ...p, leads: p.leads.map((x) => (x.id === lead.id ? { ...x, doNotContact: !x.doNotContact, stage: !x.doNotContact ? 'opt_out' : 'mapped' } : x)) }))} className="rounded-lg border border-zinc-700 p-1.5 text-zinc-400 hover:text-red-400"><Ban size={13} /></button>
                        <button type="button" title="Eliminar" onClick={() => setState((p) => ({ ...p, leads: p.leads.filter((x) => x.id !== lead.id) }))} className="rounded-lg border border-zinc-700 p-1.5 text-zinc-400 hover:text-red-400"><Trash2 size={13} /></button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {/* ======================== TAB 4: VENTAS & OBJECIONES ======================== */}
        {activeTab === 'sales' && (
          <div className="space-y-6">
            <section className="rounded-2xl border border-lime-500/30 bg-zinc-900/70 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-base font-black text-white">Calculadora SPIN / Gap Selling en Vivo (Para Demos)</h2>
                <span className="rounded-full bg-lime-400/15 px-3 py-1 text-xs font-black text-lime-300">Plan CrossBox: {gapImpact.plan.name} (${gapImpact.plan.monthly}/mes)</span>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-4">
                <label className="text-xs text-zinc-400">Atletas<input type="number" value={athletes} onChange={(e) => setAthletes(Number(e.target.value) || 0)} className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm font-bold text-white" /></label>
                <label className="text-xs text-zinc-400">Mensualidad USD<input type="number" value={avgFee} onChange={(e) => setAvgFee(Number(e.target.value) || 0)} className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm font-bold text-white" /></label>
                <label className="text-xs text-zinc-400">Pierde / mes<input type="number" value={lostPerMonth} onChange={(e) => setLostPerMonth(Number(e.target.value) || 0)} className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm font-bold text-white" /></label>
                <label className="text-xs text-zinc-400">Software actual USD<input type="number" value={currSoftware} onChange={(e) => setCurrSoftware(Number(e.target.value) || 0)} className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm font-bold text-white" /></label>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-red-500/25 bg-red-500/10 p-3.5"><p className="text-[11px] font-bold text-red-300">Fuga anual por churn</p><p className="text-2xl font-black text-red-400">${gapImpact.annualChurnLossUsd.toLocaleString()} USD</p></div>
                <div className="rounded-xl border border-lime-500/30 bg-lime-500/10 p-3.5"><p className="text-[11px] font-bold text-lime-300">Impacto anual CrossBox</p><p className="text-2xl font-black text-lime-300">+${gapImpact.totalImpactUsd.toLocaleString()} USD</p></div>
                <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-3.5"><p className="text-[11px] font-bold text-zinc-400">Cierre en 1 frase</p><p className="mt-1 text-xs text-white">Retener solo <strong>{gapImpact.breakEvenAthletes} atleta(s)</strong> al mes ya paga el sistema completo.</p></div>
              </div>
            </section>

            <section className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-base font-black text-white">Banco de Objeciones Ecuador (Chris Voss + Hormozi)</h2>
                <input value={objFilter} onChange={(e) => setObjFilter(e.target.value)} placeholder="Buscar objeción (Excel, caro, Wodify)..." className="rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-xs text-white" />
              </div>
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                {filteredObjections.map((o) => (
                  <div key={o.id} className="rounded-xl border border-zinc-800 bg-zinc-950 p-4">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="rounded bg-zinc-800 px-2 py-0.5 text-[10px] font-black text-lime-300">{o.tag}</span>
                        <p className="mt-1 text-sm font-bold text-white">&ldquo;{o.objection}&rdquo;</p>
                      </div>
                      <button type="button" onClick={() => copyText(o.id, o.reply)} className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-zinc-700 px-2.5 py-1 text-[11px] font-bold">
                        {copiedKey === o.id ? <><Check size={12} /> Copiado</> : <><Copy size={12} /> Copiar</>}
                      </button>
                    </div>
                    <p className="mt-2 text-xs text-zinc-400">{o.reply}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* ======================== TAB 5: EMBUDOS & QR ======================== */}
        {activeTab === 'funnels' && (
          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <section className="space-y-4 rounded-2xl border border-lime-500/25 bg-zinc-900/70 p-5">
              <h2 className="text-base font-black text-white">Generador Gratis de Links UTM &amp; QR Vectorial</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="text-xs text-zinc-400 sm:col-span-2">Destino CrossBox
                  <select value={utmPath} onChange={(e) => setUtmPath(e.target.value)} className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-xs font-bold text-white">
                    <option value="/crecer">/crecer (Caballo de Troya $0)</option>
                    <option value="/crossfit/calculadora">/crossfit/calculadora</option>
                    <option value="/crossfit/precios">/crossfit/precios</option>
                    <option value="/crossfit/blog">/crossfit/blog</option>
                    <option value="/comercios/registro">/comercios/registro (NEXO)</option>
                  </select>
                </label>
                <label className="text-xs text-zinc-400">utm_source<input value={utmSource} onChange={(e) => setUtmSource(e.target.value)} className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-xs text-white" /></label>
                <label className="text-xs text-zinc-400">utm_medium<input value={utmMedium} onChange={(e) => setUtmMedium(e.target.value)} className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-xs text-white" /></label>
                <label className="text-xs text-zinc-400">utm_campaign<input value={utmCampaign} onChange={(e) => setUtmCampaign(e.target.value)} className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-xs text-white" /></label>
                <label className="text-xs text-zinc-400">ref<input value={utmRef} onChange={(e) => setUtmRef(e.target.value)} className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-xs text-white" /></label>
              </div>
              <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-3 font-mono text-xs break-all text-lime-300">{trackedUrl}</div>
              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={() => copyText('utm', trackedUrl)} className="inline-flex items-center gap-1.5 rounded-xl bg-lime-400 px-4 py-2.5 text-xs font-black text-black">
                  {copiedKey === 'utm' ? <><Check size={14} /> Copiado</> : <><Copy size={14} /> Copiar URL</>}
                </button>
                <button type="button" onClick={downloadQrSvg} className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-700 bg-zinc-800 px-4 py-2.5 text-xs font-bold text-white hover:border-lime-400">
                  <Download size={14} /> Descargar QR (.svg)
                </button>
              </div>
            </section>

            <aside className="space-y-4">
              <div className="flex flex-col items-center rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6 text-center">
                <div ref={qrRef} className="rounded-2xl bg-white p-4">
                  <QRCodeSVG value={trackedUrl} size={180} level="M" includeMargin />
                </div>
                <p className="mt-3 text-xs font-bold text-white">Escanea con tu celular</p>
              </div>
              <div className="space-y-2 rounded-2xl border border-zinc-800 bg-zinc-900/70 p-4">
                <a href="./calculadora-box-crossfit-ecuador.xlsx" download className="flex items-center justify-between rounded-xl border border-lime-500/30 bg-lime-500/10 px-4 py-3 text-xs font-black text-lime-300">
                  <span className="inline-flex items-center gap-2"><FileSpreadsheet size={15} /> Plantilla Excel Lead Magnet (.xlsx)</span>
                  <Download size={14} />
                </a>
                <a href={`${CROSSBOX_URL}/crecer`} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-xs font-bold text-white">
                  <span>Abrir crossbox.lat/crecer</span><ExternalLink size={14} />
                </a>
              </div>
            </aside>
          </div>
        )}

        {/* ======================== TAB 6: COMPETENCIA & GEO ======================== */}
        {activeTab === 'intel' && (
          <div className="space-y-6">
            <section className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5">
              <h2 className="text-base font-black text-white">Battlecard de Competencia en Ecuador (CrossBox: $25 / $50 / $100 USD)</h2>
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                {COMPETITOR_BATTLECARDS.map((c) => (
                  <div key={c.name} className="rounded-xl border border-zinc-800 bg-zinc-950 p-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-black text-white">{c.name}</h3>
                      <span className="rounded bg-zinc-800 px-2 py-0.5 text-[10px] font-bold text-amber-300">{c.priceUsd}</span>
                    </div>
                    <p className="mt-1.5 text-xs text-zinc-400"><strong>Debilidad:</strong> {c.weakness}</p>
                    <p className="mt-1.5 text-xs text-lime-300"><strong>Cómo ganar:</strong> {c.counter}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-black text-white">Tracker Semanal GEO / AI Search Ecuador</h2>
                <span className="rounded-lg bg-cyan-500/20 px-3 py-1 text-xs font-black text-cyan-300">Share AI: {Math.round((geoMentioned / GEO_PROMPTS_ECUADOR.length) * 100)}%</span>
              </div>
              <div className="mt-4 space-y-2">
                {GEO_PROMPTS_ECUADOR.map((p) => {
                  const st = state.geoChecks[p.id] || {};
                  const toggle = (f) => setState((prev) => ({ ...prev, geoChecks: { ...prev.geoChecks, [p.id]: { ...st, [f]: !st[f] } } }));
                  return (
                    <div key={p.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5">
                      <div>
                        <span className="text-[10px] font-black text-lime-400">{p.id}</span>
                        <p className="text-xs font-bold text-white">&ldquo;{p.prompt}&rdquo;</p>
                      </div>
                      <div className="flex gap-1.5 text-[11px] font-bold">
                        {[['mentioned', 'Mencionado'], ['citedUrl', 'Cita URL'], ['price25Ok', '$25 OK']].map(([f, lbl]) => (
                          <button key={f} type="button" onClick={() => toggle(f)} className={`rounded-lg border px-2.5 py-1 ${st[f] ? 'border-lime-500/40 bg-lime-500/15 text-lime-300' : 'border-zinc-700 text-zinc-400'}`}>
                            {lbl}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  );
}
