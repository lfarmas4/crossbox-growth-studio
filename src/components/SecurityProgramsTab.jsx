import {
  AlertTriangle,
  Award,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Lock,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  Terminal,
  XCircle,
} from 'lucide-react';
import {
  STARTUP_PROGRAMS_ECUADOR,
  VERIFIED_APPSEC_GITHUB_STACK,
} from '../engine/securityAuditEngine';

function contrastBadge(status) {
  if (status === 'VERIFIED_CONSISTENT') return { label: 'CONTRASTE 3/3 VERIFICADO', cls: 'border-lime-500/40 bg-lime-500/15 text-lime-300' };
  if (status === 'FALSE_POSITIVE_CAUGHT') return { label: 'FALSO POSITIVO DETECTADO', cls: 'border-red-500/40 bg-red-500/15 text-red-300' };
  if (status === 'FAILED_ALL') return { label: 'BRECHA CRÍTICA 0/3', cls: 'border-red-500/40 bg-red-500/15 text-red-300' };
  return { label: 'BRECHAS PARCIALES', cls: 'border-amber-500/40 bg-amber-500/15 text-amber-300' };
}

export default function SecurityProgramsTab({
  report,
  loading,
  onRefresh,
  copiedKey,
  onCopy,
}) {
  const summary = report?.summary;
  const domains = summary?.domains || [];
  const passes = report?.passes || [];
  const nextAutoPrompt = report?.nextAutoPrompt;

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <section className="rounded-2xl border border-emerald-500/35 bg-zinc-900/80 p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-black uppercase ${
                (summary?.overallScore ?? 0) >= 85
                  ? 'border-lime-500/40 bg-lime-500/15 text-lime-300'
                  : (summary?.overallScore ?? 0) >= 65
                    ? 'border-amber-500/40 bg-amber-500/15 text-amber-300'
                    : 'border-red-500/40 bg-red-500/15 text-red-300'
              }`}>
                <Lock size={12} /> {summary ? `SEGURIDAD REAL ${summary.overallScore}% (${summary.totalPassed}/${summary.totalTests} · GRADO ${summary.grade})` : 'CARGANDO AUDITORÍA'}
              </span>
              {summary && (
                <span className="rounded-full border border-red-500/35 bg-red-500/10 px-3 py-1 text-[11px] font-black text-red-300">
                  {summary.falsePositivesCaughtCount} falsos positivos descubiertos por contraste
                </span>
              )}
              {report?.generatedAtEcuador && (
                <span className="rounded-full border border-zinc-700 bg-zinc-950 px-3 py-1 text-[11px] font-bold text-sky-300">
                  Auditado EC: {report.generatedAtEcuador}
                </span>
              )}
            </div>
            <p className="mt-2 text-xs text-zinc-400">
              18 pruebas verificables (6 dominios × 3 tests contrastados A/B/C) según <strong>OWASP Top 10:2025, ASVS 5.0, NIST CSF 2.0, RFCs TLS/SPF/DMARC/CAA/security.txt, Papers GEO/Meta y LOPDP/SPDP 2026 Ecuador</strong>.
            </p>
          </div>
          <button
            type="button"
            onClick={onRefresh}
            disabled={loading}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-xs font-black text-white hover:border-lime-400 disabled:opacity-50"
          >
            <RefreshCw size={13} className={loading ? 'animate-spin' : ''} /> Refrescar Auditoría
          </button>
        </div>
      </section>

      {/* Historial Prueba Inicial (Pass 1) vs Prueba Segunda (Pass 2) */}
      {passes.length > 0 && (
        <section className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5 space-y-3">
          <h2 className="inline-flex items-center gap-2 text-sm font-black text-white">
            <ShieldCheck size={15} className="text-lime-400" /> Evolución Verificada: Prueba Inicial (Pass 1) → Pruebas Contrastadas
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {passes.map((p, idx) => (
              <div key={`${p.label}-${idx}`} className="rounded-xl border border-zinc-800 bg-zinc-950 p-3.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="rounded bg-zinc-800 px-2 py-0.5 font-mono text-[10px] font-black text-lime-300">{p.label}</span>
                  <span className="font-black text-white">{p.overallScore}% ({p.totalPassed}/{p.totalTests})</span>
                </div>
                <p className="mt-1.5 text-[11px] text-zinc-400">
                  Grado {p.grade} · Falsos positivos detectados: <strong className="text-amber-300">{p.falsePositivesCaughtCount}</strong>
                </p>
                <p className="mt-0.5 text-[10px] text-zinc-500">{p.atEcuador} · {p.runner}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Auto-Prompt Exacto para Subir hasta 100% */}
      {nextAutoPrompt && (
        <section className="rounded-2xl border border-amber-500/40 bg-amber-500/10 p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-[10px] font-black uppercase tracking-wider text-amber-300">
                🤖 Auto-Prompt Siguiente de Remediación Total (Seguridad + LOPDP + Programas)
              </p>
              <h2 className="text-sm font-black text-white">{nextAutoPrompt.title}</h2>
            </div>
            <button
              type="button"
              onClick={() => onCopy('sec_autoprompt', nextAutoPrompt.prompt)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-3.5 py-2 text-xs font-black text-black hover:bg-amber-300"
            >
              {copiedKey === 'sec_autoprompt' ? <><Check size={13} /> Copiado</> : <><Copy size={13} /> Copiar Auto-Prompt 100%</>}
            </button>
          </div>
          <pre className="max-h-60 overflow-auto whitespace-pre-wrap rounded-xl border border-zinc-800 bg-zinc-950 p-3.5 font-mono text-[11px] leading-5 text-zinc-200">
            {nextAutoPrompt.prompt}
          </pre>
        </section>
      )}

      {/* 6 Dominios × 3 Pruebas Contrastadas (18 Tests) */}
      <section className="space-y-3">
        <h2 className="inline-flex items-center gap-2 text-sm font-black text-white">
          <ShieldAlert size={15} className="text-red-400" /> Matriz de 18 Pruebas Contrastadas (Test A vs Test B vs Test C)
        </h2>
        <div className="grid gap-4 lg:grid-cols-2">
          {domains.map((dom) => {
            const badge = contrastBadge(dom.contrastStatus);
            return (
              <article key={dom.id} className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-4 space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-black text-white">{dom.name}</h3>
                    <p className="text-[10px] font-bold text-zinc-400">{dom.standard}</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="rounded bg-zinc-800 px-2 py-0.5 text-xs font-black text-white">{dom.score}%</span>
                    <span className={`rounded border px-2 py-0.5 text-[10px] font-black ${badge.cls}`}>{badge.label}</span>
                  </div>
                </div>
                <p className={`rounded-lg border px-2.5 py-1.5 text-[11px] ${
                  dom.contrastStatus === 'FALSE_POSITIVE_CAUGHT'
                    ? 'border-red-500/30 bg-red-500/10 text-red-200'
                    : 'border-zinc-800 bg-zinc-950 text-zinc-300'
                }`}>
                  {dom.contrastNote}
                </p>
                <div className="space-y-2">
                  {(dom.tests || []).map((t) => (
                    <div key={t.id} className="flex items-start gap-2 rounded-xl border border-zinc-800 bg-zinc-950 p-2.5 text-xs">
                      {t.passed ? (
                        <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-lime-400" />
                      ) : (
                        <XCircle size={14} className="mt-0.5 shrink-0 text-red-400" />
                      )}
                      <div className="min-w-0">
                        <p className="font-bold text-white">
                          <span className="text-lime-300">{t.id}</span> · {t.role}: {t.label}
                        </p>
                        <p className="mt-0.5 break-all font-mono text-[10px] text-zinc-400">Evidencia: {t.evidence}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Programas Startups Ecuador/LATAM ($72,000+ Bootstrapped) */}
      <section className="rounded-2xl border border-lime-500/30 bg-zinc-900/70 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-[10px] font-black uppercase tracking-wider text-lime-400">
              Créditos Cloud, IA &amp; Directorios Globales Elegibles desde Ecuador ($0 Ads)
            </p>
            <h2 className="inline-flex items-center gap-2 text-base font-black text-white">
              <Award size={16} className="text-lime-400" /> Ruta de Programas ($72,000+ Bootstrapped) &amp; Bloqueadores Técnicos
            </h2>
          </div>
          <span className="rounded-full bg-lime-400/15 px-3 py-1 text-xs font-black text-lime-300">
            {STARTUP_PROGRAMS_ECUADOR.length} programas verificados
          </span>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          {STARTUP_PROGRAMS_ECUADOR.map((prog) => (
            <div key={prog.id} className="rounded-xl border border-zinc-800 bg-zinc-950 p-3.5 text-xs space-y-1.5">
              <div className="flex items-start justify-between gap-2">
                <a href={prog.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-black text-white hover:text-lime-300">
                  {prog.name} <ExternalLink size={11} />
                </a>
                <span className="shrink-0 rounded bg-lime-500/20 px-2 py-0.5 text-[10px] font-black text-lime-300">{prog.benefit}</span>
              </div>
              <p className="inline-flex items-start gap-1.5 text-[11px] text-amber-300">
                <AlertTriangle size={12} className="mt-0.5 shrink-0" /> Prerrequisito clave: {prog.blocker}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Stack de 15 Escáneres AppSec Verificados en GitHub (Reddit / SO / OWASP) */}
      <section className="rounded-2xl border border-cyan-500/30 bg-zinc-900/70 p-5 space-y-3">
        <div>
          <p className="text-[10px] font-black uppercase tracking-wider text-cyan-300">
            Consenso GitHub + r/netsec + r/appsec + Stack Overflow + OWASP
          </p>
          <h2 className="inline-flex items-center gap-2 text-base font-black text-white">
            <Terminal size={16} className="text-cyan-400" /> 15 Herramientas Open-Source de Seguridad Verificadas
          </h2>
        </div>
        <div className="grid gap-2.5 md:grid-cols-2 lg:grid-cols-3">
          {VERIFIED_APPSEC_GITHUB_STACK.map((tool) => (
            <div key={tool.id} className="rounded-xl border border-zinc-800 bg-zinc-950 p-3 text-xs space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="font-black text-white">{tool.repo}</span>
                <span className="rounded bg-zinc-800 px-2 py-0.5 text-[10px] font-black text-cyan-300">★ {tool.stars}</span>
              </div>
              <p className="text-[10px] font-bold text-lime-300">{tool.category} · {tool.license}</p>
              <p className="text-zinc-400">{tool.role}</p>
              <p className="truncate rounded bg-zinc-900 px-2 py-1 font-mono text-[10px] text-zinc-300" title={tool.cmd}>{tool.cmd}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
