import { useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  Cpu,
  ExternalLink,
  Globe,
  Play,
  Radar,
  RefreshCw,
  ShieldCheck,
  Terminal,
  XCircle,
} from 'lucide-react';
import {
  OFFICIAL_BENCHMARK_STACK,
  VERIFIED_GITHUB_MCP_STACK,
  auditSingleDraft,
  generateRemediationAutoPrompt,
} from '../engine/auditEngine';

const MCP_CONFIG_SNIPPET = JSON.stringify(
  {
    mcpServers: {
      'crossbox-growth-auditor': {
        command: 'node',
        args: ['tools/growth-studio-mcp/server.mjs'],
      },
      playwright: {
        command: 'npx',
        args: ['-y', '@playwright/mcp@latest'],
      },
      'osp-marketing-tools': {
        command: 'uvx',
        args: ['--from', 'git+https://github.com/open-strategy-partners/osp_marketing_tools.git', 'osp_marketing_tools'],
      },
      'n8n-mcp': {
        command: 'npx',
        args: ['-y', 'n8n-mcp'],
      },
    },
  },
  null,
  2
);

function badgeClass(verdictOrStatus) {
  if (['PASS', 'HEALTHY', 'success'].includes(verdictOrStatus)) {
    return 'border-lime-500/40 bg-lime-500/15 text-lime-300';
  }
  if (['WARN', 'ATTENTION', 'in_progress', 'queued'].includes(verdictOrStatus)) {
    return 'border-amber-500/40 bg-amber-500/15 text-amber-300';
  }
  return 'border-red-500/40 bg-red-500/15 text-red-300';
}

export default function MonitorAuditTab({
  telemetry,
  githubRuns,
  loading,
  error,
  onRefresh,
  onDispatchCloudAudit,
  hasGithubToken,
  copiedKey,
  onCopy,
}) {
  const [draftChannel, setDraftChannel] = useState('whatsapp');
  const [draftText, setDraftText] = useState(
    'Hola Andrés, vi tu box en Cumbayá. Si todavía llevan reservas y cobros en Excel, con CrossBox desde $25 USD automatizas todo con 5 días gratis sin tarjeta. ¿Te paso un video de 90s?'
  );

  const draftAudit = useMemo(
    () => auditSingleDraft({ channel: draftChannel, text: draftText }),
    [draftChannel, draftText]
  );

  const health = telemetry?.health || { overall: 0, status: 'ATTENTION', breakdown: {} };
  const geo = telemetry?.geoSeo;
  const tech = telemetry?.technicalBenchmarks;
  const competitors = telemetry?.competitors || [];
  const daily = telemetry?.dailyCreation;
  const alerts = telemetry?.alerts || [];
  const reachableComp = competitors.filter((c) => c.reachable).length;
  const autoPrompt = useMemo(
    () => telemetry?.autoPrompt || (telemetry ? generateRemediationAutoPrompt(telemetry) : null),
    [telemetry]
  );

  return (
    <div className="space-y-6">
      {/* Banner Maestro de Vigilancia Activa */}
      <section className="rounded-2xl border border-lime-500/35 bg-zinc-900/80 p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-black uppercase ${badgeClass(health.status)}`}>
                <ShieldCheck size={13} /> {telemetry ? `SALUD ${health.overall}/100 · ${health.status}` : 'CARGANDO TELEMETRÍA'}
              </span>
              {telemetry?.runner && (
                <span className="rounded-full border border-zinc-700 bg-zinc-950 px-3 py-1 text-[11px] font-bold text-zinc-300">
                  Origen: {telemetry.runner}
                </span>
              )}
              {telemetry?.generatedAtEcuador && (
                <span className="rounded-full border border-zinc-700 bg-zinc-950 px-3 py-1 text-[11px] font-bold text-sky-300">
                  Última auditoría EC: {telemetry.generatedAtEcuador}
                </span>
              )}
            </div>
            <p className="mt-2 text-xs text-zinc-400">
              Vigilancia real cada 6 horas vía GitHub Actions ($0/mes): sondea <code>crossbox.lat</code>, los 6 competidores en Ecuador y audita cada pack con reglas <strong>OSP Editing Codes + Promptfoo Quality Gates</strong>.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={onRefresh}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-xs font-black text-white hover:border-lime-400 disabled:opacity-50"
            >
              <RefreshCw size={13} className={loading ? 'animate-spin' : ''} /> Refrescar En Vivo
            </button>
            <button
              type="button"
              onClick={onDispatchCloudAudit}
              className="inline-flex items-center gap-1.5 rounded-xl bg-lime-400 px-3.5 py-2.5 text-xs font-black text-black hover:bg-lime-300"
            >
              <Play size={13} /> {hasGithubToken ? 'Ejecutar Auditoría Cloud' : 'Abrir Actions Cloud'}
            </button>
          </div>
        </div>
        {error && (
          <p className="mt-3 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-200">
            Nota de red: {error}
          </p>
        )}
      </section>

      {/* 5 KPIs Reales Medibles */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        <div className="rounded-xl border border-lime-500/30 bg-lime-500/10 p-4">
          <p className="text-[10px] font-bold uppercase text-lime-300">Salud Global</p>
          <p className="mt-1 text-2xl font-black text-lime-300">{health.overall}/100</p>
          <p className="text-[11px] text-zinc-400">Todos los marcadores</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">
          <p className="text-[10px] font-bold uppercase text-zinc-400">GEO/SEO AI Search</p>
          <p className="mt-1 text-2xl font-black text-sky-300">{geo?.score ?? 0}/100</p>
          <p className="text-[11px] text-zinc-400">{geo?.botsAllowed?.length ?? 0}/4 bots IA OK</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">
          <p className="text-[10px] font-bold uppercase text-zinc-400">Estándares Oficiales</p>
          <p className="mt-1 text-2xl font-black text-emerald-300">{tech?.score ?? 0}/100</p>
          <p className="text-[11px] text-zinc-400">Schema/OG/CWV/OWASP</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">
          <p className="text-[10px] font-bold uppercase text-zinc-400">Calidad OSP / Promptfoo</p>
          <p className="mt-1 text-2xl font-black text-white">{telemetry?.catalogQuality?.averageScore ?? 0}/100</p>
          <p className="text-[11px] text-zinc-400">Promedio catálogo SEO</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">
          <p className="text-[10px] font-bold uppercase text-zinc-400">Competidores En Vivo</p>
          <p className="mt-1 text-2xl font-black text-amber-300">{reachableComp}/{competitors.length || 6}</p>
          <p className="text-[11px] text-zinc-400">{competitors.filter((c) => c.changedSinceLastRun).length} cambios detectados</p>
        </div>
      </div>

      {/* Auto-Prompt Automático de Remediación / Expansión */}
      {autoPrompt && (
        <section className={`rounded-2xl border p-5 space-y-3 ${autoPrompt.openGaps === 0 ? 'border-lime-500/40 bg-lime-500/10' : 'border-amber-500/40 bg-amber-500/10'}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-[10px] font-black uppercase tracking-wider text-lime-300">
                🤖 Auto-Prompt Generado Automáticamente desde el Monitor
              </p>
              <h2 className="text-sm font-black text-white">{autoPrompt.title}</h2>
            </div>
            <button
              type="button"
              onClick={() => onCopy('auto_prompt', autoPrompt.prompt)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-lime-400 px-3.5 py-2 text-xs font-black text-black hover:bg-lime-300"
            >
              {copiedKey === 'auto_prompt' ? <><Check size={13} /> Auto-Prompt Copiado</> : <><Copy size={13} /> Copiar Auto-Prompt</>}
            </button>
          </div>
          <pre className="max-h-52 overflow-auto whitespace-pre-wrap rounded-xl border border-zinc-800 bg-zinc-950 p-3.5 font-mono text-[11px] leading-5 text-zinc-200">
            {autoPrompt.prompt}
          </pre>
        </section>
      )}

      {/* Alertas Activas Detectadas por el Auditor */}
      <section className="rounded-2xl border border-amber-500/25 bg-zinc-900/70 p-5">
        <div className="flex items-center justify-between">
          <h2 className="inline-flex items-center gap-2 text-sm font-black text-white">
            <AlertTriangle size={15} className="text-amber-400" /> Hallazgos &amp; Alertas Reales del Auditor
          </h2>
          <span className="rounded-full bg-amber-400/20 px-2.5 py-0.5 text-xs font-black text-amber-300">
            {alerts.length} alertas
          </span>
        </div>
        {alerts.length === 0 ? (
          <p className="mt-3 rounded-xl border border-lime-500/30 bg-lime-500/10 p-3 text-xs font-bold text-lime-200">
            ✅ Sin alertas críticas: GEO/SEO, competidores y contenido pasaron todos los controles.
          </p>
        ) : (
          <div className="mt-3 space-y-2">
            {alerts.map((a, idx) => (
              <div key={`${a.code}-${idx}`} className="flex items-start gap-2.5 rounded-xl border border-zinc-800 bg-zinc-950 p-3 text-xs">
                <span className="shrink-0 rounded bg-amber-500/20 px-2 py-0.5 text-[10px] font-black text-amber-300">
                  {a.area} · {a.code}
                </span>
                <p className="text-zinc-200">{a.message}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Qué Creó Automáticamente Hoy + Veredicto OSP */}
      {daily && (
        <section className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-[10px] font-black uppercase tracking-wider text-lime-400">
                Producción Automática del Día ({daily.dateUtc})
              </p>
              <h2 className="text-base font-black text-white">{daily.sourcePresetTitle}</h2>
            </div>
            <span className={`rounded-full border px-3 py-1 text-xs font-black ${badgeClass(daily.audit?.verdict)}`}>
              Quality Gate: {daily.audit?.score}/100 · {daily.audit?.verdict}
            </span>
          </div>

          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {(daily.audit?.checks || []).map((chk) => (
              <div key={chk.code} className="flex items-start gap-2 rounded-xl border border-zinc-800 bg-zinc-950 p-3 text-xs">
                {chk.passed ? (
                  <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-lime-400" />
                ) : (
                  <XCircle size={15} className="mt-0.5 shrink-0 text-red-400" />
                )}
                <div>
                  <p className="font-black text-white">{chk.code}</p>
                  <p className="text-[11px] text-zinc-400">{chk.label}</p>
                </div>
              </div>
            ))}
          </div>

          {daily.pack && (
            <div className="grid gap-3 md:grid-cols-2">
              <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-3.5">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-black uppercase text-lime-300">Reel Generado Hoy ({daily.audit?.metrics?.reelWords} palabras)</p>
                  <button
                    type="button"
                    onClick={() => onCopy('daily_reel', daily.pack.reelScript)}
                    className="inline-flex items-center gap-1 rounded-lg border border-zinc-700 px-2 py-1 text-[11px] font-bold"
                  >
                    {copiedKey === 'daily_reel' ? <><Check size={11} /> Copiado</> : <><Copy size={11} /> Copiar</>}
                  </button>
                </div>
                <pre className="mt-2 whitespace-pre-wrap font-sans text-xs text-zinc-300">{daily.pack.reelScript}</pre>
              </div>
              <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-3.5">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-black uppercase text-sky-300">Post LinkedIn Generado Hoy</p>
                  <button
                    type="button"
                    onClick={() => onCopy('daily_li', daily.pack.linkedinPost)}
                    className="inline-flex items-center gap-1 rounded-lg border border-zinc-700 px-2 py-1 text-[11px] font-bold"
                  >
                    {copiedKey === 'daily_li' ? <><Check size={11} /> Copiado</> : <><Copy size={11} /> Copiar</>}
                  </button>
                </div>
                <pre className="mt-2 whitespace-pre-wrap font-sans text-xs text-zinc-300">{daily.pack.linkedinPost}</pre>
              </div>
            </div>
          )}
        </section>
      )}

      {/* Auditor Interactivo OSP + Promptfoo de Cualquier Borrador */}
      <section className="rounded-2xl border border-purple-500/30 bg-zinc-900/70 p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-[10px] font-black uppercase tracking-wider text-purple-300">
              Auditor Activo en Tiempo Real (OSP Editing Codes + Anti-AI-Slop)
            </p>
            <h2 className="text-base font-black text-white">Pega cualquier WhatsApp, Reel o Post para calificarlo antes de publicar</h2>
          </div>
          <span className={`rounded-full border px-3 py-1 text-xs font-black ${badgeClass(draftAudit.verdict)}`}>
            Nota: {draftAudit.score}/100 · {draftAudit.verdict}
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {['whatsapp', 'reel', 'linkedin', 'tweet'].map((ch) => (
            <button
              key={ch}
              type="button"
              onClick={() => setDraftChannel(ch)}
              className={`rounded-lg px-3 py-1 text-xs font-black uppercase ${
                draftChannel === ch ? 'bg-purple-400 text-black' : 'border border-zinc-700 bg-zinc-950 text-zinc-300'
              }`}
            >
              {ch}
            </button>
          ))}
        </div>

        <textarea
          aria-label="Texto para auditar con OSP"
          rows={3}
          value={draftText}
          onChange={(e) => setDraftText(e.target.value)}
          className="w-full rounded-xl border border-zinc-700 bg-zinc-950 p-3 text-xs text-white focus:border-purple-400 focus:outline-none"
        />

        <div className="grid gap-2 sm:grid-cols-2">
          {draftAudit.checks.map((c) => (
            <div key={c.code} className="flex items-start gap-2 rounded-xl border border-zinc-800 bg-zinc-950 p-2.5 text-xs">
              {c.passed ? (
                <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-lime-400" />
              ) : (
                <XCircle size={14} className="mt-0.5 shrink-0 text-red-400" />
              )}
              <div>
                <p className="font-bold text-white">{c.code} · {c.label}</p>
                {c.fix && <p className="mt-0.5 text-[11px] text-amber-300">Fix: {c.fix}</p>}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Estándares Técnicos Oficiales (Google Search Central / Schema / OG / X / CWV / OWASP / Lychee) */}
      {tech?.checks?.length > 0 && (
        <section className="rounded-2xl border border-emerald-500/30 bg-zinc-900/70 p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="inline-flex items-center gap-2 text-sm font-black text-emerald-300">
              <ShieldCheck size={15} /> Marcadores Oficiales (Google Search Central · Schema.org · OpenGraph · web.dev · OWASP)
            </h3>
            <span className={`rounded-full border px-2.5 py-0.5 text-xs font-black ${badgeClass(tech.verdict)}`}>
              {tech.score}/100 · {tech.verdict}
            </span>
          </div>
          <div className="grid gap-2.5 md:grid-cols-2 lg:grid-cols-3">
            {tech.checks.map((c) => (
              <div key={c.code} className="rounded-xl border border-zinc-800 bg-zinc-950 p-3 text-xs space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-black text-white">{c.code}</span>
                  <span className={`rounded px-2 py-0.5 text-[10px] font-black ${c.passed ? 'bg-lime-500/20 text-lime-300' : 'bg-amber-500/20 text-amber-300'}`}>
                    {c.passed ? 'ENCENDIDO' : 'PENDIENTE'}
                  </span>
                </div>
                <p className="text-[10px] font-bold text-emerald-300">{c.standard}</p>
                <p className="text-zinc-300">{c.label}</p>
                <p className="text-[11px] text-zinc-400">{c.detail}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* GEO/SEO crossbox.lat + Competidores Reales */}
      <div className="grid gap-4 lg:grid-cols-2">
        <section className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5 space-y-3">
          <h3 className="inline-flex items-center gap-2 text-sm font-black text-sky-300">
            <Globe size={15} /> Sonda GEO/SEO Real en crossbox.lat
          </h3>
          <div className="space-y-2">
            {(geo?.checks || []).map((c) => (
              <div key={c.code} className="flex items-start justify-between gap-2 rounded-xl border border-zinc-800 bg-zinc-950 p-3 text-xs">
                <div>
                  <p className="font-bold text-white">{c.code} · {c.label}</p>
                  <p className="text-[11px] text-zinc-400">{c.detail}</p>
                </div>
                <span className={`shrink-0 rounded px-2 py-0.5 text-[10px] font-black ${c.passed ? 'bg-lime-500/20 text-lime-300' : 'bg-amber-500/20 text-amber-300'}`}>
                  {c.passed ? 'OK' : 'PENDIENTE'}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5 space-y-3">
          <h3 className="inline-flex items-center gap-2 text-sm font-black text-amber-300">
            <Radar size={15} /> Vigilancia HTTP &amp; SHA-256 Competidores Ecuador
          </h3>
          <div className="space-y-2">
            {competitors.map((c) => (
              <div key={c.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-zinc-800 bg-zinc-950 p-3 text-xs">
                <div>
                  <a href={c.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-black text-white hover:text-lime-300">
                    {c.name} <ExternalLink size={11} />
                  </a>
                  <p className="text-[11px] text-zinc-400">
                    Base: {c.baselineUsd} · {c.ms}ms · Hash: <code>{c.sha || 'N/A'}</code>
                    {c.priceSignals?.length > 0 && ` · Detectado: ${c.priceSignals.join(', ')}`}
                  </p>
                </div>
                <span className={`rounded px-2 py-0.5 text-[10px] font-black ${c.reachable ? 'bg-lime-500/20 text-lime-300' : 'bg-red-500/20 text-red-300'}`}>
                  HTTP {c.status || 'ERR'}{c.changedSinceLastRun ? ' · CAMBIO' : ''}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Historial Real de Ejecuciones en GitHub Actions */}
      <section className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="inline-flex items-center gap-2 text-sm font-black text-white">
            <Activity size={15} className="text-lime-400" /> Ejecuciones Reales en GitHub Actions (lfarmas4/crossbox-growth-studio)
          </h3>
          <a
            href="https://github.com/lfarmas4/crossbox-growth-studio/actions"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-bold text-lime-300 hover:underline"
          >
            Ver todos los logs <ExternalLink size={12} />
          </a>
        </div>
        {githubRuns.length === 0 ? (
          <p className="text-xs text-zinc-400">Sin corridas listadas aún (o límite de API pública alcanzado temporalmente).</p>
        ) : (
          <div className="space-y-2">
            {githubRuns.map((run) => (
              <a
                key={run.id}
                href={run.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-xs hover:border-lime-400/50"
              >
                <div>
                  <p className="font-bold text-white">{run.name}</p>
                  <p className="text-[11px] text-zinc-400">
                    Evento: {run.event} · {new Date(run.created_at).toLocaleString('es-EC')}
                  </p>
                </div>
                <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-black uppercase ${badgeClass(run.conclusion || run.status)}`}>
                  {run.conclusion || run.status}
                </span>
              </a>
            ))}
          </div>
        )}
      </section>

      {/* Stack MCP Verificado de GitHub (Transportado) */}
      <section className="rounded-2xl border border-cyan-500/30 bg-zinc-900/70 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-[10px] font-black uppercase tracking-wider text-cyan-300">
              Ecosistema MCP Open-Source Verificado en GitHub
            </p>
            <h3 className="inline-flex items-center gap-2 text-base font-black text-white">
              <Cpu size={16} className="text-cyan-400" /> Servidores MCP para Vigilancia Activa y Marketing Orgánico ($0/mes)
            </h3>
          </div>
          <button
            type="button"
            onClick={() => onCopy('mcp_cfg', MCP_CONFIG_SNIPPET)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-400 px-3.5 py-2 text-xs font-black text-black hover:bg-cyan-300"
          >
            {copiedKey === 'mcp_cfg' ? <><Check size={13} /> Copiado mcp_config.json</> : <><Terminal size={13} /> Copiar mcp_config.json</>}
          </button>
        </div>

        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {VERIFIED_GITHUB_MCP_STACK.map((srv) => (
            <div key={srv.id} className="rounded-xl border border-zinc-800 bg-zinc-950 p-3.5 text-xs space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-black text-white">{srv.id}</span>
                <span className={`rounded px-2 py-0.5 text-[10px] font-black ${srv.activeNow ? 'bg-lime-500/20 text-lime-300' : 'bg-zinc-800 text-zinc-300'}`}>
                  {srv.activeNow ? 'ACTIVO AQUÍ' : `★ ${srv.stars}`}
                </span>
              </div>
              <p className="font-mono text-[10px] text-cyan-300">{srv.repo} ({srv.license})</p>
              <p className="text-zinc-400">{srv.role}</p>
              <p className="truncate rounded bg-zinc-900 px-2 py-1 font-mono text-[10px] text-zinc-300" title={srv.installCmd}>
                {srv.installCmd}
              </p>
            </div>
          ))}
        </div>

        <div className="border-t border-zinc-800 pt-4 space-y-2.5">
          <p className="text-[10px] font-black uppercase tracking-wider text-emerald-300">
            Herramientas Oficiales de Auditoría &amp; Foros Web (GitHub + web.dev + Schema.org + OWASP)
          </p>
          <div className="grid gap-2.5 md:grid-cols-2 lg:grid-cols-3">
            {OFFICIAL_BENCHMARK_STACK.map((item) => (
              <div key={item.id} className="rounded-xl border border-zinc-800 bg-zinc-950 p-3 text-xs space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-black text-white">{item.repo}</span>
                  <span className={`rounded px-2 py-0.5 text-[10px] font-black ${item.measuredHere ? 'bg-lime-500/20 text-lime-300' : 'bg-zinc-800 text-zinc-300'}`}>
                    {item.measuredHere ? 'MEDIDO AQUÍ' : `★ ${item.stars}`}
                  </span>
                </div>
                <p className="text-zinc-400">{item.standard}</p>
                <p className="truncate rounded bg-zinc-900 px-2 py-1 font-mono text-[10px] text-zinc-300" title={item.installCmd}>
                  {item.installCmd}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
