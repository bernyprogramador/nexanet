import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import OptimizedImage from '@/components/OptimizedImage'

export const metadata: Metadata = {
  title: 'Limpieza Corporativa en Lleida · Cumplimiento PRL · Nexanet Serveis',
  description:
    'Empresa de limpieza corporativa en Lleida. Personal propio, PRL y CAE auditable, factura única. Presupuesto cerrado en menos de 24h.',
  alternates: { canonical: 'https://www.nexanet.es' },
}

/* ──────────────────────────────────────────────────────────
   Datos: bullets, services, proceso y FAQs.
   Editables en un solo sitio para que el copy NO se entierre
   en el JSX.
   ────────────────────────────────────────────────────────── */

const heroBullets = [
  'Recupera horas de gestión interna',
  'Cumplimiento PRL y CAE auditable',
  'Espacios seguros para tu plantilla',
  'Factura única, sin extras al cierre',
]

const services = [
  {
    id: 'oficinas',
    badge: 'Oficinas y Locales',
    title: 'Mantenimiento para empresas.',
    body: 'Nos adaptamos a tus horarios. Tarifa plana sin sorpresas.',
    price: 'Desde 115 € / mes',
    img: '/images/limpieza-oficinas.jpg',
    cta: 'Cotizar',
  },
  {
    id: 'obras',
    badge: 'Finales de Obra',
    title: 'Limpieza técnica post-construcción.',
    body: 'Documentación PRL en regla. Entrega puntual garantizada.',
    price: 'Desde 3,10 € / m²',
    img: '/images/limpieza-obras.jpg',
    cta: 'Solicitar',
  },
  {
    id: 'comunidades',
    badge: 'Comunidades',
    title: 'Planes completos para comunidades de propietarios.',
    body: 'Pasillos, portales y ascensores. Sin anexos ocultos.',
    price: 'Desde 65 € / mes',
    img: '/images/limpieza-comunidades.jpg',
    cta: 'Mejorar precio',
  },
  {
    id: 'eventos',
    badge: 'Post-Eventos',
    title: 'Limpieza Post-Eventos.',
    body: 'Bodas, congresos, ferias. El espacio listo en menos de 24h.',
    price: 'A medida',
    img: '/images/postevento.png',
    cta: 'Consultar',
  },
]

const proceso = [
  {
    n: '01',
    title: 'Visita técnica gratuita',
    body: 'Pasamos por tu centro o llamada de 15’. Medimos, fotografiamos, escuchamos tus particularidades.',
  },
  {
    n: '02',
    title: 'Propuesta cerrada en menos de 24h',
    body: 'Tarifa plana, alcance detallado, documentación PRL/CAE adjunta. Sin permanencias abusivas.',
  },
  {
    n: '03',
    title: 'Equipo propio operando',
    body: 'Plantilla identificada, supervisión continua y reporte mensual de calidad. Tú olvídate.',
  },
]

const faqs = [
  {
    q: '¿Trabajan con personal propio o subcontratado?',
    a: '100% personal propio. Todos dados de alta en Seguridad Social, con EPIs y formación en PRL. Nunca subcontratamos.',
  },
  {
    q: '¿Tienen seguro de responsabilidad civil?',
    a: 'Sí. Operamos con póliza de Responsabilidad Civil de amplia cobertura. Te entregamos la documentación antes de firmar.',
  },
  {
    q: '¿Cuánto tiempo tardan en enviar un presupuesto?',
    a: 'En menos de 24h. Para instalaciones con particularidades, hacemos visita técnica gratuita previa.',
  },
  {
    q: '¿Qué incluye el cumplimiento CAE?',
    a: 'Documentación de operarios, evaluación de riesgos específica del centro y comunicación con tu servicio de prevención.',
  },
  {
    q: '¿Qué zonas de Lleida cubren?',
    a: 'Toda la comarca del Segrià: Lleida ciudad, Alpicat, Almacelles, Torres de Segre, Sudanell, Albatàrrec y colindantes.',
  },
]

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-custom-light/10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Header />

      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <OptimizedImage
            src="/images/hero-flota.jpg"
            alt="Flota Nexanet"
            fill
            className="object-cover"
            priority
            fallbackGradient="from-custom-navy to-custom-black"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-custom-navy/95 via-custom-navy/70 to-custom-navy/20" />
        </div>
        <div className="absolute top-20 left-10 w-64 h-64 bg-custom-bright/20 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent-500/15 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-3 py-1.5 mb-7">
              <span className="w-2 h-2 bg-accent-400 rounded-full animate-pulse" />
              <span className="text-white/85 text-xs font-semibold">
                Facility Management corporativo · Lleida i Segrià
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-[1.05] drop-shadow-2xl">
              Tus oficinas limpias, seguras y conformes.
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-custom-bright to-accent-300">
                Sin que tengas que pensar en ello.
              </span>
            </h1>

            <div className="grid sm:grid-cols-2 gap-2.5 max-w-xl mb-9 mt-2">
              {heroBullets.map((b) => (
                <div key={b} className="flex items-center gap-2.5 text-gray-100">
                  <span className="shrink-0 w-6 h-6 rounded-full bg-accent-500/20 text-accent-300 flex items-center justify-center text-sm font-bold">
                    ✓
                  </span>
                  <span className="text-sm">{b}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <Link href="/contacto" className="btn-cta text-base">
                Pedir presupuesto en 24h →
              </Link>
              <Link
                href="/servicios"
                className="glass text-white font-semibold px-6 py-3 sm:px-8 sm:py-4"
              >
                Ver servicios y precios
              </Link>
            </div>

            {/* Micro-reassurance bar — mata objeciones antes del scroll */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-8 text-xs text-white/70">
              <span>
                <span className="text-accent-400 mr-1.5">●</span>Respuesta &lt; 24h
              </span>
              <span>
                <span className="text-accent-400 mr-1.5">●</span>Sin permanencia
              </span>
              <span>
                <span className="text-accent-400 mr-1.5">●</span>Personal propio en plantilla
              </span>
              <span>
                <span className="text-accent-400 mr-1.5">●</span>Cobertura: Lleida + Segrià
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ── TRUST BANNER (overlap) ───────────────────────────── */}
      <section className="relative -mt-12 z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                t: 'Personal propio asegurado',
                s: 'Nunca subcontratamos. RC en regla.',
              },
              {
                t: 'PRL y CAE al 100%',
                s: 'Documentación auditable a tu servicio de prevención.',
              },
              {
                t: 'Contratos sin ataduras',
                s: 'Tarifa plana, factura única, sin extras sorpresa.',
              },
            ].map((x) => (
              <div key={x.t} className="card-3d p-5 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-custom-light/30 flex items-center justify-center shrink-0">
                  <svg
                    className="w-6 h-6 text-custom-blue"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 12l2 2 4-4m5.6-4A12 12 0 0112 3a12 12 0 01-8.6 3A12 12 0 003 9c0 5.6 3.8 10.3 9 11.6 5.2-1.3 9-6 9-11.6 0-1-.1-2-.4-3z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="font-bold text-custom-navy">{x.t}</p>
                  <p className="text-xs text-gray-500">{x.s}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICIOS (4 cards) ──────────────────────────────── */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-xs font-bold uppercase tracking-widest text-custom-bright mb-3">
              Servicios
            </p>
            <h2 className="section-title">Soluciones cerradas, precios a la vista.</h2>
            <p className="section-subtitle mx-auto mt-4">
              Tarifa orientativa por servicio. La cotización final se cierra en menos de 24h tras
              visita técnica gratuita.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s) => (
              <div key={s.id} className="card-3d overflow-hidden group">
                <div className="image-3d h-48">
                  <OptimizedImage
                    src={s.img}
                    alt={s.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-6">
                  <span className="inline-block bg-accent-100 text-accent-600 font-black text-xs uppercase tracking-widest px-3 py-1 rounded-full mb-3">
                    {s.badge}
                  </span>
                  <h3 className="text-xl font-bold text-custom-navy mb-3 leading-tight">
                    {s.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">{s.body}</p>
                  <p className="price-anchor text-2xl mb-4">{s.price}</p>
                  <Link
                    href={`/servicios#${s.id}`}
                    className="btn-secondary text-sm px-5 py-3 inline-block"
                  >
                    {s.cta} →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESO 1·2·3 ────────────────────────────────────── */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-custom-bright mb-3">
              Cómo trabajamos
            </p>
            <h2 className="section-title">De primer email a equipo operando en 7 días.</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {proceso.map((p) => (
              <div key={p.n} className="card-3d p-7">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-custom-bright to-custom-blue text-white font-black text-lg flex items-center justify-center shadow-lg mb-4">
                  {p.n}
                </div>
                <h3 className="font-bold text-custom-navy mb-2 text-lg">{p.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS ────────────────────────────────────────────── */}
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-5">
          {[
            { n: '100%', l: 'Personal propio' },
            { n: '<24h', l: 'Respuesta de presupuesto' },
            { n: '0', l: 'Costes ocultos' },
            { n: '100%', l: 'PRL · CAE auditable' },
          ].map((s) => (
            <div key={s.l} className="stat-3d text-center p-7">
              <p className="text-5xl font-black text-accent-400 mb-1">{s.n}</p>
              <p className="text-gray-300 text-sm font-medium">{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-custom-bright mb-3">
              Preguntas frecuentes
            </p>
            <h2 className="section-title">
              Lo que un comprador B2B necesita saber antes de firmar.
            </h2>
          </div>
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <details key={i} className="card-3d group">
                <summary className="p-5 cursor-pointer list-none flex items-center justify-between gap-4 font-bold text-custom-navy hover:text-custom-bright transition-colors">
                  {f.q}
                  <svg
                    className="w-5 h-5 transition-transform duration-300 group-open:rotate-180"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="px-5 pb-5 text-gray-600 text-sm leading-relaxed border-t border-gray-100 pt-4">
                  {f.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA FINAL ────────────────────────────────────────── */}
      <section className="cta-3d py-20">
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4 leading-tight">
            ¿Listo para sacar la limpieza de tu lista de problemas?
          </h2>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Presupuesto cerrado en 24h. Sin compromiso, sin letra pequeña, sin sorpresas en factura.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link href="/contacto" className="btn-cta text-base">
              Calcular mi presupuesto →
            </Link>
            <a
              href="tel:+34665892435"
              className="glass text-white font-semibold px-6 py-3 sm:px-8 sm:py-4"
            >
              Llamar +34 665 89 24 35
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
