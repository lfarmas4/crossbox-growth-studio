import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import App from '../App';
import {
  SEO_GUIDE_PRESETS,
  buildWhatsAppMessage,
  calculateGapSelling,
  evaluateAbSignificance,
  generate10OrganicAssets,
  normalizeCsvLeads,
  normalizeEcPhone,
} from '../engine/studioEngine';
import { auditContentPack, auditSingleDraft } from '../engine/auditEngine';

const MOCK_TELEMETRY = {
  generatedAt: '2026-12-30T08:10:00.000Z',
  generatedAtEcuador: '30/12/2026, 3:10 a. m.',
  runner: 'github-actions-cron',
  health: { overall: 91, status: 'HEALTHY', breakdown: { geoScore: 80, contentScore: 100, competitorCoveragePct: 100, freshnessPct: 100 } },
  catalogQuality: { averageScore: 100, allPassed: true, items: [] },
  geoSeo: {
    score: 100,
    verdict: 'PASS',
    botsAllowed: ['GPTBot', 'ClaudeBot', 'PerplexityBot', 'Google-Extended'],
    checks: [{ code: 'GEO-ROBOTS', label: 'Bots IA permitidos (4/4)', passed: true, detail: 'OK' }],
  },
  technicalBenchmarks: {
    score: 100,
    verdict: 'PASS',
    medianTtfbMs: 210,
    checks: [{ code: 'SOCIAL-TWITTER', standard: 'X / Twitter Cards Spec', label: 'Meta name="twitter:card" estándar', passed: true, detail: 'OK' }],
  },
  competitors: [
    { id: 'wodify', name: 'Wodify', url: 'https://www.wodify.com/pricing', baselineUsd: '$99–$399/mes', status: 200, reachable: true, ms: 320, sha: 'abc123def456', priceSignals: ['$100'], changedSinceLastRun: false },
  ],
  dailyCreation: {
    dateUtc: '2026-12-30',
    sourcePresetTitle: 'Guía 2026 Ecuador',
    audit: {
      score: 100,
      verdict: 'PASS',
      checks: [{ code: 'OSP-WIIFM', label: 'Hook concreto', passed: true }],
      metrics: { reelWords: 80 },
    },
    pack: { reelScript: 'HOOK: Box Ecuador', linkedinPost: 'Post Ecuador $25' },
  },
  alerts: [{ severity: 'warn', area: 'GEO/SEO', code: 'SEO-BLOG-SSG', message: 'Blog pendiente de deploy en crossbox.lat' }],
};

const MOCK_SECURITY_REPORT = {
  generatedAtEcuador: '30/12/2026, 4:25 a. m.',
  summary: {
    overallScore: 56,
    totalPassed: 10,
    totalTests: 18,
    grade: 'D',
    falsePositivesCaughtCount: 2,
    domains: [
      {
        id: 'csp-xss-xsleaks',
        name: '2. CSP Real, XSS & Aislamiento XS-Leaks',
        standard: 'OWASP ASVS V3',
        score: 33,
        passedCount: 1,
        totalTests: 3,
        contrastStatus: 'FALSE_POSITIVE_CAUGHT',
        contrastNote: 'CONTRADICCIÓN DETECTADA: la prueba superficial (A) dio PASS pero el contraste profundo (B/C) descubrió brechas reales.',
        tests: [{ id: 'D2-B', role: 'Test B', label: 'CSP sin unsafe-inline', passed: false, evidence: 'unsafe-inline=true' }],
      },
    ],
  },
  passes: [
    { label: 'pass1-baseline', overallScore: 50, totalPassed: 9, totalTests: 18, grade: 'D', falsePositivesCaughtCount: 3, atEcuador: '30/12/2026', runner: 'local' },
    { label: 'pass2-post-hardening', overallScore: 56, totalPassed: 10, totalTests: 18, grade: 'D', falsePositivesCaughtCount: 2, atEcuador: '30/12/2026', runner: 'local' },
  ],
  nextAutoPrompt: { title: 'Auto-Prompt Exacto para Subir de 56% → 100%', prompt: 'OLEADA 1 — DNS & Correo Corporativo' },
};

describe('CrossBox Growth Studio — Standalone Engine, Active Auditor & 7-Tab UI', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
    global.fetch = vi.fn((url) => {
      if (String(url).includes('live-telemetry.json')) {
        return Promise.resolve({ ok: true, json: () => Promise.resolve(MOCK_TELEMETRY) });
      }
      if (String(url).includes('security-audit-report.json')) {
        return Promise.resolve({ ok: true, json: () => Promise.resolve(MOCK_SECURITY_REPORT) });
      }
      if (String(url).includes('api.github.com')) {
        return Promise.resolve({
          ok: true,
          json: () =>
            Promise.resolve({
              workflow_runs: [
                {
                  id: 999,
                  name: 'Autonomous Monitor, Audit & Daily Content Factory ($0/mes)',
                  event: 'schedule',
                  status: 'completed',
                  conclusion: 'success',
                  created_at: '2026-12-30T08:10:00Z',
                  html_url: 'https://github.com/lfarmas4/crossbox-growth-studio/actions/runs/999',
                },
              ],
            }),
        });
      }
      return Promise.resolve({ ok: false, status: 404 });
    });
  });

  it('normaliza teléfonos Ecuador, importa CSV deduplicado y todos los presets SEO pasan OSP con 100/100', () => {
    expect(normalizeEcPhone('099 351 8412')).toBe('+593993518412');
    const csv = 'title,city,phone,website\nBox Quito,Quito,0991112233,https://app.wodify.com/q\nBox Quito Dup,Quito,+593991112233,\n';
    const leads = normalizeCsvLeads(csv);
    expect(leads).toHaveLength(1);
    expect(leads[0].software).toBe('wodify');
    expect(buildWhatsAppMessage(leads[0], 'D0')).toContain('WODIFY');

    for (const preset of SEO_GUIDE_PRESETS) {
      const pack = generate10OrganicAssets({
        topic: preset.title,
        summary: preset.summary,
        targetPath: preset.path,
        bullets: preset.bullets,
        faq: preset.faq,
      });
      const audit = auditContentPack(pack);
      expect(audit.score, `Preset ${preset.slug} failed: ${audit.fixes.join(', ')}`).toBe(100);
      expect(audit.verdict).toBe('PASS');
    }

    const sloppy = auditSingleDraft({ channel: 'whatsapp', text: 'En el mundo actual revoluciona tu sinergia.' });
    expect(sloppy.verdict).toBe('FAIL');
  });

  it('calcula SPIN/Gap Selling y significancia A/B Z-test correctamente', () => {
    const gap = calculateGapSelling({ athletes: 80, avgFeeUsd: 50, monthlyLost: 3, currentSoftwareUsd: 199 });
    expect(gap.plan.monthly).toBe(50);
    expect(gap.softwareSavingsUsd).toBe((199 - 50) * 12);

    const small = evaluateAbSignificance({ aViews: 10, aConversions: 1, bViews: 10, bConversions: 4 });
    expect(small.ready).toBe(false);
    const sig = evaluateAbSignificance({ aViews: 120, aConversions: 6, bViews: 120, bConversions: 24 });
    expect(sig.ready).toBe(true);
    expect(sig.winner).toBe('Variante B');
  });

  it('opera Autopilot, Monitor Live (telemetría + auditor borrador + MCP), Contenido con badge OSP y resto de pestañas', async () => {
    const openSpy = vi.spyOn(window, 'open').mockImplementation(() => null);
    render(<App />);

    // Tab 1: Autopilot 1-Botón
    expect(screen.getByText(/CrossBox Growth Studio/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Cola 15 WhatsApps Hoy/i }));
    expect(screen.getByText(/4 pendientes/i)).toBeInTheDocument();

    fireEvent.click(screen.getAllByRole('button', { name: /Aprobar/i })[0]);
    expect(openSpy).toHaveBeenCalledWith(expect.stringContaining('https://wa.me/'), '_blank', 'noopener,noreferrer');

    // Kill-Switch
    fireEvent.click(screen.getByRole('button', { name: /Pausa Global/i }));
    expect(screen.getByRole('button', { name: /Cazar Boxes EC/i })).toBeDisabled();
    fireEvent.click(screen.getByRole('button', { name: /Reanudar Autopilot/i }));

    // Tab 2: Monitor Live & Auditoría Activa
    fireEvent.click(screen.getByRole('button', { name: /Monitor Live/i }));
    await waitFor(() => {
      expect(screen.getByText(/SALUD 91\/100 · HEALTHY/i)).toBeInTheDocument();
    });
    expect(screen.getByText(/Blog pendiente de deploy en crossbox\.lat/i)).toBeInTheDocument();
    expect(screen.getByText(/Autonomous Monitor, Audit & Daily Content Factory/i)).toBeInTheDocument();
    expect(screen.getByText(/osp-marketing-tools/i)).toBeInTheDocument();
    expect(screen.getByText(/Auto-Prompt Generado Automáticamente/i)).toBeInTheDocument();
    expect(screen.getByText(/SOCIAL-TWITTER/i)).toBeInTheDocument();

    // Auditor interactivo detecta cliché IA en tiempo real
    const draftBox = screen.getByLabelText(/Texto para auditar con OSP/i);
    fireEvent.change(draftBox, { target: { value: 'En el mundo actual revoluciona tu sinergia.' } });
    expect(screen.getByText(/Nota: 0\/100 · FAIL/i)).toBeInTheDocument();

    // Tab 3: Seguridad Contrastada & Programas
    fireEvent.click(screen.getByRole('button', { name: /Seguridad & Prog/i }));
    expect(screen.getByText(/SEGURIDAD REAL 56%/i)).toBeInTheDocument();
    expect(screen.getByText(/FALSO POSITIVO DETECTADO/i)).toBeInTheDocument();
    expect(screen.getByText(/PostHog for Startups/i)).toBeInTheDocument();
    expect(screen.getByText(/aquasecurity\/trivy/i)).toBeInTheDocument();

    // Tab 3b: Media & Video Hub (MP4 Reels, Carruseles 1080x1350, RSS)
    fireEvent.click(screen.getByRole('button', { name: /Media & Video/i }));
    expect(screen.getByText(/Videos Verticales MP4 Listos/i)).toBeInTheDocument();
    expect(screen.getByText(/Carrusel 4 Láminas/i)).toBeInTheDocument();
    expect(screen.getByText(/Feed RSS 2\.0/i)).toBeInTheDocument();

    // Tab 4: Contenido 1→10 + Badge OSP en vivo
    fireEvent.click(screen.getByRole('button', { name: /Contenido 1→10/i }));
    expect(screen.getByText(/Auditor Activo OSP \+ Promptfoo: 100\/100 \(PASS\)/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Tema Libre/i }));
    fireEvent.change(screen.getByPlaceholderText(/Escribe un tema/i), { target: { value: 'Retencion CrossFit Cuenca' } });
    expect(screen.getByText(/SLIDE 1 \(PORTADA\): Retencion CrossFit Cuenca/i)).toBeInTheDocument();

    // Tabs 4, 5, 6, 7
    fireEvent.click(screen.getByRole('button', { name: /CRM & WA/i }));
    expect(screen.getByText(/Box Cumbayá Athletics/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Ventas & Obj/i }));
    expect(screen.getByText(/Calculadora SPIN/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Embudos & QR/i }));
    expect(document.querySelector('svg')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /Comp\. & GEO/i }));
    expect(screen.getByText(/Battlecard de Competencia en Ecuador/i)).toBeInTheDocument();

    openSpy.mockRestore();
  }, 15000);
});
