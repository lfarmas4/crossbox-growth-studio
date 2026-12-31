import { Check, Copy, Download, ExternalLink, Film, Image as ImageIcon, Rss, Share2, Sparkles } from 'lucide-react';

const VERTICAL_VIDEOS = [
  {
    id: 'reel-01',
    title: 'Reel #1 · ¿Sigues cobrando en Excel y WhatsApp?',
    duration: '16s · 9:16 Vertical · H.264 + Audio',
    file: './media/reel-01-deja-excel-ecuador.mp4',
    poster: './media/carousel-01-hook.jpg',
    downloadName: 'crossbox-reel-01-deja-excel-ecuador.mp4',
    targetUrl: 'https://crossbox.lat/crecer?utm_source=reels&utm_medium=organic_video&utm_campaign=deja_excel_ec',
    channels: ['Instagram Reels', 'TikTok', 'YouTube Shorts', 'Estados WhatsApp', 'Facebook Reels'],
    caption: `¿Tu box de CrossFit en Ecuador todavía cobra en Excel y WhatsApp? ⚠️

Solo 3 atletas que dejan de ir sin alerta te cuestan $1,728 USD perdidos al año.
Mientras el software de afuera cobra $99–$399/mes en inglés, con CrossBox Ecuador arrancas desde $25 USD/mes con pagos por transferencia local y factura con RUC.

🎁 Empieza HOY en $0 sin tarjeta (activa Boletos QR, Tienda NEXO o Progreso VIP):
👉 https://crossbox.lat/crecer

#CrossFitEcuador #BoxCrossFit #CrossFitQuito #CrossFitGuayaquil #CrossFitCuenca #EmprendedoresEcuador #SoftwareGimnasios #CrossBox`,
  },
  {
    id: 'reel-02',
    title: 'Reel #2 · Competencias, Throwdowns y HYROX Ecuador 2027',
    duration: '10.5s · 9:16 Vertical · H.264 + Audio',
    file: './media/reel-02-competencias-hyrox-ecuador.mp4',
    poster: './media/post-competencias-2027.jpg',
    downloadName: 'crossbox-reel-02-competencias-hyrox-ecuador.mp4',
    targetUrl: 'https://crossbox.lat/cotizador?utm_source=reels&utm_medium=organic_video&utm_campaign=competencias_ec_2027',
    channels: ['Instagram Reels', 'TikTok', 'Facebook Reels', 'WhatsApp Organizadores'],
    caption: `¿Organizas un Throwdown, Copa Inter-Box o carrera HYROX en Ecuador este 2027? 🏆

Deja atrás planillas de papel y comprobantes perdidos en WhatsApp:
✅ Inscripciones y validación de transferencias
✅ Boletos QR para atletas y público
✅ Jueces desde el celular + leaderboard en vivo (como PWR Games 2026)
✅ Cámara de Meta con IA

Calcula cuánto cuesta tu evento en 30 segundos en USD:
👉 https://crossbox.lat/cotizador
O activa Boletos QR GRATIS ($0) en: https://crossbox.lat/crecer

#HYROXEcuador #CompetenciasCrossFitEcuador #CrossFitEcuador #FitnessEcuador #ThrowdownEcuador #CrossBox`,
  },
];

const CAROUSEL_SLIDES = [
  { id: 'c1', slide: 'Slide 1/4 · Hook', title: '¿Tu box todavía cobra en Excel y WhatsApp?', file: './media/carousel-01-hook.jpg', downloadName: 'crossbox-carrusel-01-hook.jpg' },
  { id: 'c2', slide: 'Slide 2/4 · Precios USD', title: 'Comparativa real en USD (CrossBox vs Wodify vs BoxMagic)', file: './media/carousel-02-precios.jpg', downloadName: 'crossbox-carrusel-02-precios.jpg' },
  { id: 'c3', slide: 'Slide 3/4 · Ingresos Extra', title: 'Competencias QR + Tienda NEXO + Coliseo PRs', file: './media/carousel-03-eventos.jpg', downloadName: 'crossbox-carrusel-03-eventos.jpg' },
  { id: 'c4', slide: 'Slide 4/4 · CTA $0', title: 'Activa 1 módulo GRATIS ($0 sin tarjeta) en /crecer', file: './media/carousel-04-cta.jpg', downloadName: 'crossbox-carrusel-04-cta.jpg' },
];

const CAROUSEL_COPY = `Desliza 👉 Si administras un box de CrossFit o centro funcional en Ecuador, estos números te interesan:

1️⃣ Perder apenas 3 atletas al mes por falta de seguimiento te cuesta $1,728 USD al año.
2️⃣ Pagar software extranjero ($99–$399/mes) se come tu margen en dólares.
3️⃣ Con CrossBox Ecuador tienes reservas, WODs, corte de caja en USD, competencias con boletos QR y tienda NEXO desde $25 USD/mes.
4️⃣ Puedes empezar HOY en $0 sin tarjeta en 👉 https://crossbox.lat/crecer

💬 Comenta "EXCEL" o entra a crossbox.lat/crossfit/blog para bajar gratis la plantilla financiera de boxes en Ecuador (.xlsx).

#CrossFitEcuador #GestionDeGimnasios #CrossFitQuito #CrossFitGuayaquil #CrossFitCuenca #CrossBox`;

const TRAFFIC_POSTERS = [
  {
    id: 'p-comp',
    badge: 'Tráfico Normal · Atletas & Organizadores',
    title: 'Calendario y Guía de Competencias CrossFit & HYROX Ecuador 2027',
    file: './media/post-competencias-2027.jpg',
    downloadName: 'crossbox-post-competencias-ecuador-2027.jpg',
    blogUrl: 'https://crossbox.lat/crossfit/guias/competencias-crossfit-hyrox-ecuador-2027',
    caption: `🏆 Publicamos la Guía y Calendario Estacional 2027 de Competencias de CrossFit y HYROX en Ecuador.

Incluye ventanas de torneos (Sierra y Costa), costos reales de inscripción en USD, categorías y cómo evitar los 4 errores que arruinan un evento.
👉 Léela gratis aquí: https://crossbox.lat/crossfit/guias/competencias-crossfit-hyrox-ecuador-2027`,
  },
  {
    id: 'p-abrir',
    badge: 'Tráfico Normal · Emprendedores & Coaches',
    title: '¿Cuánto cuesta abrir un Box de CrossFit en Ecuador en 2027?',
    file: './media/post-presupuesto-box-2027.jpg',
    downloadName: 'crossbox-post-abrir-box-ecuador-2027.jpg',
    blogUrl: 'https://crossbox.lat/crossfit/guias/cuanto-cuesta-abrir-box-crossfit-ecuador',
    caption: `💰 ¿Pensando en abrir un box de CrossFit o centro funcional en Ecuador en 2027?

Publicamos el desglose real en dólares (Box Boutique $14k–$24k vs Estándar $25k–$45k), punto de equilibrio (45–65 socios) y plantilla Excel gratuita en USD.
👉 Lee la guía completa: https://crossbox.lat/crossfit/guias/cuanto-cuesta-abrir-box-crossfit-ecuador`,
  },
];

const PUBLISHED_EDITORIAL_BLOGS = [
  {
    title: 'Calendario y guía de competencias CrossFit & HYROX Ecuador 2027',
    url: 'https://crossbox.lat/crossfit/guias/competencias-crossfit-hyrox-ecuador-2027',
    cover: './media/competencias-ecuador-2027.jpg',
    tag: 'Nuevo · Eventos/HYROX',
  },
  {
    title: 'Cuánto cuesta abrir un box de CrossFit en Ecuador en 2027 (USD)',
    url: 'https://crossbox.lat/crossfit/guias/cuanto-cuesta-abrir-box-crossfit-ecuador',
    cover: './media/abrir-box-ecuador.jpg',
    tag: 'Nuevo · Emprendimiento',
  },
  {
    title: 'Cómo retener atletas en tu box en Ecuador (Plan Enero–Marzo + WA)',
    url: 'https://crossbox.lat/crossfit/guias/retencion-atletas-box-crossfit-ecuador',
    cover: './media/retencion-atletas-ecuador.jpg',
    tag: 'Nuevo · Retención',
  },
  {
    title: 'CrossBox vs PushPress vs SugarWOD en Ecuador 2027 (USD)',
    url: 'https://crossbox.lat/crossfit/alternativas/pushpress-sugarwod',
    cover: './media/comparativa-software-ecuador.jpg',
    tag: 'Nuevo · Comparativa',
  },
];

export default function MediaStudioTab({ copiedKey, onCopy }) {
  const copyBtn = (key, text, label = 'Copiar texto') => (
    <button
      type="button"
      onClick={() => onCopy(key, text)}
      className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-700 bg-zinc-900 px-3 py-2 text-xs font-bold text-white hover:border-lime-400"
    >
      {copiedKey === key ? <Check size={13} className="text-lime-400" /> : <Copy size={13} />}
      {copiedKey === key ? 'Copiado' : label}
    </button>
  );

  return (
    <div className="space-y-6">
      {/* Header + RSS Syndication */}
      <section className="rounded-2xl border border-lime-400/35 bg-gradient-to-br from-lime-400/10 via-zinc-900 to-zinc-950 p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-lime-400 px-3 py-1 text-[11px] font-black uppercase text-black">
              <Sparkles size={12} /> Factory Multimedia &amp; Tráfico Orgánico Vivo
            </span>
            <h2 className="mt-2 text-lg font-black text-white">
              Videos MP4 Verticales, Carruseles 1080×1350, Blogs Publicados y Feed RSS
            </h2>
            <p className="mt-1 text-xs text-zinc-300">
              Descarga cualquier video o lámina directo a tu celular en 1 toque y súbelo a Instagram, TikTok, Facebook, LinkedIn o Estados de WhatsApp con el copy ya optimizado.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href="https://crossbox.lat/crossfit/blog"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-lime-400 px-3.5 py-2 text-xs font-black text-black hover:bg-lime-300"
            >
              <ExternalLink size={13} /> Abrir Blog Vivo (9 guías)
            </a>
            <a
              href="https://crossbox.lat/rss.xml"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/40 bg-amber-400/10 px-3.5 py-2 text-xs font-black text-amber-300 hover:bg-amber-400/20"
            >
              <Rss size={13} /> Feed RSS 2.0
            </a>
            {copyBtn('rss-url', 'https://crossbox.lat/rss.xml', 'Copiar URL RSS')}
          </div>
        </div>
        <p className="mt-3 rounded-xl border border-zinc-800 bg-zinc-950/80 px-3.5 py-2.5 text-[11px] text-zinc-400">
          <strong className="text-lime-300">Auto-publicación $0:</strong> conecta{' '}
          <code className="text-white">https://crossbox.lat/rss.xml</code> una sola vez en{' '}
          <strong>dlvr.it</strong>, <strong>IFTTT</strong> o <strong>Buffer (plan gratis)</strong> para que cada nuevo artículo o noticia de CrossBox se publique automáticamente en tu página de Facebook, LinkedIn y X.
        </p>
      </section>

      {/* 1. Playable MP4 Vertical Videos */}
      <section className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="flex items-center gap-2 text-base font-black text-white">
            <Film size={17} className="text-lime-400" /> Videos Verticales MP4 Listos (Reels · TikTok · Shorts)
          </h3>
          <span className="rounded-full bg-lime-400/15 px-3 py-1 text-[11px] font-black text-lime-300">
            {VERTICAL_VIDEOS.length} MP4 con audio
          </span>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          {VERTICAL_VIDEOS.map((vid) => (
            <article key={vid.id} className="rounded-2xl border border-zinc-800 bg-zinc-950 p-4 flex flex-col gap-4 sm:flex-row">
              <div className="mx-auto w-48 shrink-0 overflow-hidden rounded-xl border border-zinc-800 bg-black">
                <video
                  controls
                  playsInline
                  preload="metadata"
                  poster={vid.poster}
                  src={vid.file}
                  className="aspect-[9/16] w-full bg-black object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between gap-3">
                <div>
                  <span className="rounded bg-lime-400/15 px-2 py-0.5 text-[10px] font-black uppercase text-lime-300">
                    {vid.duration}
                  </span>
                  <h4 className="mt-1.5 text-sm font-black text-white">{vid.title}</h4>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {vid.channels.map((ch) => (
                      <span key={ch} className="rounded-md border border-zinc-800 bg-zinc-900 px-2 py-0.5 text-[10px] font-bold text-zinc-400">
                        {ch}
                      </span>
                    ))}
                  </div>
                  <pre className="mt-3 max-h-32 overflow-y-auto whitespace-pre-wrap rounded-xl border border-zinc-800 bg-zinc-900/70 p-2.5 text-[11px] text-zinc-300">
                    {vid.caption}
                  </pre>
                </div>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={vid.file}
                    download={vid.downloadName}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-lime-400 px-3.5 py-2 text-xs font-black text-black hover:bg-lime-300"
                  >
                    <Download size={13} /> Descargar MP4
                  </a>
                  {copyBtn(`cap-${vid.id}`, vid.caption, 'Copiar Caption')}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 2. 4-Slide Instagram / LinkedIn Carousel */}
      <section className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="flex items-center gap-2 text-base font-black text-white">
              <ImageIcon size={17} className="text-lime-400" /> Carrusel 4 Láminas (1080×1350 · IG / LinkedIn / FB)
            </h3>
            <p className="mt-0.5 text-xs text-zinc-400">
              Listo para subir en secuencia 1→4. Diseñado con tipografía limpia, precios reales USD y CTA a /crecer.
            </p>
          </div>
          {copyBtn('carousel-copy', CAROUSEL_COPY, 'Copiar Copy del Carrusel')}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CAROUSEL_SLIDES.map((s) => (
            <article key={s.id} className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 flex flex-col justify-between">
              <div>
                <img src={s.file} alt={s.title} loading="lazy" className="aspect-[4/5] w-full object-cover border-b border-zinc-800" />
                <div className="p-3">
                  <p className="text-[10px] font-black uppercase text-lime-400">{s.slide}</p>
                  <p className="mt-1 text-xs font-bold text-white">{s.title}</p>
                </div>
              </div>
              <div className="p-3 pt-0">
                <a
                  href={s.file}
                  download={s.downloadName}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-lime-400/40 bg-lime-400/10 px-3 py-2 text-xs font-black text-lime-300 hover:bg-lime-400 hover:text-black transition"
                >
                  <Download size={13} /> Descargar JPG
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. Standalone Posters + Live Editorial Blogs */}
      <div className="grid gap-5 lg:grid-cols-2">
        <section className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5 space-y-4">
          <h3 className="flex items-center gap-2 text-base font-black text-white">
            <Share2 size={16} className="text-lime-400" /> Posters de Tráfico Orgánico (Grupos FB · LinkedIn · WA)
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {TRAFFIC_POSTERS.map((p) => (
              <article key={p.id} className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 flex flex-col justify-between">
                <div>
                  <img src={p.file} alt={p.title} loading="lazy" className="aspect-[4/5] w-full object-cover border-b border-zinc-800" />
                  <div className="p-3">
                    <span className="text-[10px] font-black uppercase text-amber-300">{p.badge}</span>
                    <h4 className="mt-1 text-xs font-black text-white">{p.title}</h4>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 p-3 pt-0">
                  <a
                    href={p.file}
                    download={p.downloadName}
                    className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl bg-lime-400 px-2.5 py-2 text-[11px] font-black text-black"
                  >
                    <Download size={12} /> JPG
                  </a>
                  {copyBtn(`post-${p.id}`, p.caption, 'Copy')}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5 space-y-4">
          <h3 className="flex items-center gap-2 text-base font-black text-white">
            <ExternalLink size={16} className="text-lime-400" /> Nuevos Blogs &amp; Portadas Publicados en crossbox.lat
          </h3>
          <div className="space-y-3">
            {PUBLISHED_EDITORIAL_BLOGS.map((b) => (
              <article key={b.url} className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-950 p-3">
                <img src={b.cover} alt={b.title} loading="lazy" className="h-16 w-28 shrink-0 rounded-lg object-cover border border-zinc-800" />
                <div className="min-w-0 flex-1">
                  <span className="text-[10px] font-black uppercase text-lime-400">{b.tag}</span>
                  <p className="mt-0.5 truncate text-xs font-black text-white">{b.title}</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <a
                      href={b.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg bg-zinc-800 px-2.5 py-1 text-[11px] font-bold text-lime-300 hover:bg-zinc-700"
                    >
                      <ExternalLink size={11} /> Ver artículo
                    </a>
                    <a
                      href={b.cover}
                      download
                      className="inline-flex items-center gap-1 rounded-lg border border-zinc-700 px-2.5 py-1 text-[11px] font-bold text-zinc-300 hover:border-lime-400"
                    >
                      <Download size={11} /> Portada
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
