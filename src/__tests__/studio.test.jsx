import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import App from '../App';
import {
  buildWhatsAppMessage,
  calculateGapSelling,
  evaluateAbSignificance,
  generate10OrganicAssets,
  normalizeCsvLeads,
  normalizeEcPhone,
} from '../engine/studioEngine';

describe('CrossBox Growth Studio — Standalone Engine & 6-Tab UI', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  it('normaliza teléfonos Ecuador, importa CSV deduplicado y genera 10 piezas desde tema libre', () => {
    expect(normalizeEcPhone('099 351 8412')).toBe('+593993518412');
    const csv = 'title,city,phone,website\nBox Quito,Quito,0991112233,https://app.wodify.com/q\nBox Quito Dup,Quito,+593991112233,\n';
    const leads = normalizeCsvLeads(csv);
    expect(leads).toHaveLength(1);
    expect(leads[0].software).toBe('wodify');
    expect(buildWhatsAppMessage(leads[0], 'D0')).toContain('WODIFY');

    const pack = generate10OrganicAssets({ topic: 'HYROX Quito 2026' });
    expect(pack.carouselSlides).toHaveLength(6);
    expect(pack.xThread).toHaveLength(3);
    expect(pack.stories).toHaveLength(2);
    expect(pack.reelScript).toContain('HYROX Quito 2026');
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

  it('opera los botones 1-toque, cola de aprobación, Kill-Switch y navega por las 6 pestañas', () => {
    const openSpy = vi.spyOn(window, 'open').mockImplementation(() => null);
    render(<App />);

    // Tab 1: Autopilot 1-Botón
    expect(screen.getByText(/CrossBox Growth Studio/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Cola 15 WhatsApps Hoy/i }));
    expect(screen.getByText(/4 pendientes/i)).toBeInTheDocument();

    // Aprobar primera tarjeta WhatsApp
    fireEvent.click(screen.getAllByRole('button', { name: /Aprobar/i })[0]);
    expect(openSpy).toHaveBeenCalledWith(expect.stringContaining('https://wa.me/'), '_blank', 'noopener,noreferrer');

    // Kill-Switch deshabilita botones
    fireEvent.click(screen.getByRole('button', { name: /Pausa Global/i }));
    expect(screen.getByRole('button', { name: /Cazar Boxes EC/i })).toBeDisabled();
    fireEvent.click(screen.getByRole('button', { name: /Reanudar Autopilot/i }));

    // Tab 2: Creador de Contenido Tema Libre
    fireEvent.click(screen.getByRole('button', { name: /Contenido 1→10/i }));
    fireEvent.click(screen.getByRole('button', { name: /Tema Libre/i }));
    fireEvent.change(screen.getByPlaceholderText(/Escribe un tema/i), { target: { value: 'Retencion CrossFit Cuenca' } });
    expect(screen.getByText(/SLIDE 1 \(PORTADA\): Retencion CrossFit Cuenca/i)).toBeInTheDocument();

    // Tab 3: CRM & WhatsApp
    fireEvent.click(screen.getByRole('button', { name: /CRM & WA/i }));
    expect(screen.getByText(/Box Cumbayá Athletics/i)).toBeInTheDocument();

    // Tab 4: Ventas & Objeciones
    fireEvent.click(screen.getByRole('button', { name: /Ventas & Obj/i }));
    expect(screen.getByText(/Calculadora SPIN/i)).toBeInTheDocument();

    // Tab 5: Embudos & QR
    fireEvent.click(screen.getByRole('button', { name: /Embudos & QR/i }));
    expect(document.querySelector('svg')).toBeTruthy();

    // Tab 6: Competencia & GEO
    fireEvent.click(screen.getByRole('button', { name: /Comp\. & GEO/i }));
    expect(screen.getByText(/Battlecard de Competencia en Ecuador/i)).toBeInTheDocument();

    openSpy.mockRestore();
  });
});
