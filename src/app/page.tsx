import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import OptimizedImage from '@/components/OptimizedImage'

export const metadata: Metadata = {
  title: 'Limpieza Profesional en Lleida | Nexanet Serveis',
  description: 'Empresa líder de limpieza corporativa en Lleida. Oficinas, comunidades y finales de obra. Personal propio y asegurado. PRL y CAE al 100%. Presupuesto sin compromiso.',
  alternates: { canonical: 'https://www.nexanet.es' },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: '¿Trabajan con personal propio o subcontratado?', acceptedAnswer: { '@type': 'Answer', text: '100% personal propio. Todos nuestros operarios están dados de alta en Seguridad Social, cuentan con EPIs adecuados y han recibido formación en PRL.' } },
    { '@type': 'Question', name: '¿Tienen seguro de responsabilidad civil?', acceptedAnswer: { '@type': 'Answer', text: 'Sí. Operamos con póliza de Responsabilidad Civil de amplia cobertura. Te entregamos la documentación antes de firmar cualquier contrato.' } },
    { '@type': 'Question', name: '¿Cuánto tiempo tardan en enviar un presupuesto?', acceptedAnswer: { '@type': 'Answer', text: 'En menos de 24 horas recibirás tu propuesta personalizada.' } },
    { '@type': 'Question', name: '¿Qué zonas de Lleida cubren?', acceptedAnswer: { '@type': 'Answer', text: 'Toda la comarca del Segrià: Lleida ciudad, Alpicat, Almacelles, Torres de Segre y municipios colindantes.' } },
  ],
}

const trustItems = [
  {
    icon: (
      <svg className="w-10 h-10 text-custom-bright" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: 'Personal Propio Asegurado',
  },
  {
    icon: (
      <svg className="w-10 h-10 text-custom-bright" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
      </svg>
    ),
    title: 'Cumplimiento PRL y CAE estricto',
  },
  {
    icon: (
      <svg className="w-10 h-10 text-custom-bright" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Contratos sin ataduras abusivas',
  },
]

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-custom-light/10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Header />

      {/* HERO SECTION - 3D Modern */}
      <section className="relative overflow-hidden">
        {/* Background Image with 3D Effect */}
        <div className="absolute inset-0">
          <OptimizedImage
            src="/images/hero-flota.jpg"
            alt="Flota de vehículos y sede Nexanet"
            fill
            className="object-cover"
            priority
            fallbackGradient="from-custom-navy to-custom-black"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-custom-navy/95 via-custom-navy/60 to-transparent" />
        </div>

        {/* Decorative 3D Elements */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-custom-bright/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-custom-bright/20 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-32 sm:py-24">
          <div className="max-w-4xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8 mt-12 sm:mt-0">
              <span className="w-2 h-2 bg-custom-bright rounded-full animate-pulse" />
              <span className="text-white/80 text-sm font-medium">Empresa líder en Lleida</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6 leading-tight drop-shadow-2xl">
              Limpieza profesional
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-custom-bright to-custom-light">
                en Lleida.
              </span>
            </h1>

            <div className="flex flex-col gap-3 text-base sm:text-lg md:text-xl text-gray-200 mb-10 max-w-2xl">
              <p className="flex items-center gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-custom-bright/20 text-custom-bright flex items-center justify-center text-sm font-bold">✓</span> 
                Empresa de Facility Management de nueva generación.
              </p>
              <p className="flex items-center gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-custom-bright/20 text-custom-bright flex items-center justify-center text-sm font-bold">✓</span> 
                Nuevos estándares de limpieza industrial.
              </p>
              <p className="flex items-center gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-custom-bright/20 text-custom-bright flex items-center justify-center text-sm font-bold">✓</span> 
                Auditoría PRL y Cumplimiento Normativo al 100%.
              </p>
              <p className="flex items-center gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-custom-bright/20 text-custom-bright flex items-center justify-center text-sm font-bold">✓</span> 
                Operativa moderna y sin costes ocultos.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
              <Link href="/contacto" className="btn-primary text-base sm:text-lg">
                Calcular mi presupuesto ahora
              </Link>
              <Link href="/servicios" className="glass text-white font-semibold px-6 py-4 sm:px-10 sm:py-5 text-center hover:bg-white/20 transition-all flex items-center justify-center">
                Ver servicios
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-8 h-8 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* TRUST BANNER - 3D Cards */}
      <section className="relative -mt-16 z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {trustItems.map((item, index) => (
              <div key={index} className="card-3d p-6 flex items-center gap-4">
                <div className="icon-3d">
                  {item.icon}
                </div>
                <span className="font-bold text-custom-navy text-lg">
                  {item.title}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES PREVIEW - 3D Cards */}
      <section className="py-24 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block text-custom-bright font-bold text-sm uppercase tracking-wider mb-4">
              Nuestros Servicios
            </span>
            <h2 className="section-title">Soluciones profesionales</h2>
            <p className="section-subtitle mx-auto">
              Limpieza integral para empresas, comunidades e industria
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Service Card 1 */}
            <div className="card-3d overflow-hidden group">
              <div className="image-3d h-48">
                <OptimizedImage
                  src="/images/limpieza-oficinas.jpg"
                  alt="Limpieza de oficinas"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                  fallbackGradient="from-custom-bright/30 to-custom-blue/30"
                />
              </div>
              <div className="p-6">
                <span className="inline-block bg-accent-100 text-accent-600 font-black text-xs uppercase tracking-widest px-3 py-1 rounded-full mb-3">Oficinas y Locales</span>
                <h3 className="text-xl font-bold text-custom-navy mb-3">
                  Mantenimiento para empresas.
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  Nos adaptamos a tus horarios. Tarifa plana sin sorpresas.
                </p>
                <p className="price-anchor text-2xl mb-4">Desde 115 €</p>
                <Link href="/servicios#oficinas" className="btn-secondary text-sm px-5 py-3 inline-block">
                  Cotizar →
                </Link>
              </div>
            </div>

            {/* Service Card 2 */}
            <div className="card-3d overflow-hidden group">
              <div className="image-3d h-48">
                <OptimizedImage
                  src="/images/limpieza-obras.jpg"
                  alt="Limpieza de obras"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                  fallbackGradient="from-custom-bright/30 to-custom-blue/30"
                />
              </div>
              <div className="p-6">
                <span className="inline-block bg-accent-100 text-accent-600 font-black text-xs uppercase tracking-widest px-3 py-1 rounded-full mb-3">Finales de Obra</span>
                <h3 className="text-xl font-bold text-custom-navy mb-3">
                  Limpieza técnica post-construcción.
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  Documentación PRL en regla. Entrega puntual garantizada.
                </p>
                <p className="price-anchor text-2xl mb-4">Desde 3,10 € / m²</p>
                <Link href="/servicios#obras" className="btn-secondary text-sm px-5 py-3 inline-block">
                  Solicitar →
                </Link>
              </div>
            </div>

            {/* Service Card 3 */}
            <div className="card-3d overflow-hidden group">
              <div className="image-3d h-48">
                <OptimizedImage
                  src="/images/limpieza-comunidades.jpg"
                  alt="Limpieza de comunidades"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                  fallbackGradient="from-custom-bright/30 to-custom-blue/30"
                />
              </div>
              <div className="p-6">
                <span className="inline-block bg-accent-100 text-accent-600 font-black text-xs uppercase tracking-widest px-3 py-1 rounded-full mb-3">Comunidades de Propietarios</span>
                <h3 className="text-xl font-bold text-custom-navy mb-3">
                  Planes completos para comunidades de propietarios.
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  Pasillos, portales y ascensores. Sin anexos ocultos.
                </p>
                <p className="price-anchor text-2xl mb-4">Desde 65 €</p>
                <Link href="/servicios#comunidades" className="btn-secondary text-sm px-5 py-3 inline-block">
                  Mejorar precio →
                </Link>
              </div>
            </div>

            {/* Service Card 4 */}
            <div className="card-3d overflow-hidden group">
              <div className="image-3d h-48">
                <OptimizedImage
                  src="/images/postevento.png"
                  alt="Limpieza post-eventos"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                  fallbackGradient="from-purple-200/60 to-purple-400/60"
                />
              </div>
              <div className="p-6">
                <span className="inline-block bg-accent-100 text-accent-600 font-black text-xs uppercase tracking-widest px-3 py-1 rounded-full mb-3">Post-Eventos</span>
                <h3 className="text-xl font-bold text-custom-navy mb-3">
                  Limpieza Post-Eventos.
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  Bodas, congresos, ferias. El espacio listo en menos de 24h.
                </p>
                <p className="price-anchor text-2xl mb-4">A medida</p>
                <Link href="/servicios#eventos" className="btn-secondary text-sm px-5 py-3 inline-block">
                  Consultar →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block text-custom-bright font-bold text-sm uppercase tracking-wider mb-4">
              Preguntas Frecuentes
            </span>
            <h2 className="section-title">Todo lo que necesitas saber</h2>
          </div>

          <div className="space-y-4">
            {[
              {
                q: '¿Trabajan con personal propio o subcontratado?',
                a: '100% personal propio. Todos nuestros operarios están dados de alta en Seguridad Social, cuentan con EPIs adecuados y han recibido formación en PRL. Nunca subcontratamos.',
              },
              {
                q: '¿Tienen seguro de responsabilidad civil?',
                a: 'Sí. Operamos con póliza de Responsabilidad Civil de amplia cobertura. Te entregamos la documentación antes de firmar cualquier contrato.',
              },
              {
                q: '¿Puedo cambiar la frecuencia del servicio más adelante?',
                a: 'Absolutamente. Nuestros contratos son flexibles. Si tus necesidades cambian (cambio de horario, frecuencia, aumento de superficie), nos adaptamos sin penalizaciones.',
              },
              {
                q: '¿Cuánto tiempo tardan en enviar un presupuesto?',
                a: 'En menos de 24 horas recibirás tu propuesta personalizada. Para instalaciones con particularidades, realizamos una visita técnica gratuita previa.',
              },
              {
                q: '¿Qué zonas de Lleida cubren?',
                a: 'Toda la comarca del Segrià: Lleida ciudad, Alpicat, Almacelles, Torres de Segre, Sudanell, Albatàrrec y municipios colindantes. Consulta cobertura para tu código postal.',
              },
              {
                q: '¿Qué incluye el cumplimiento CAE?',
                a: 'La Coordinación de Actividades Empresariales (CAE) incluye: entrega de documentación de nuestros operarios, evaluación de riesgos específica para tu centro, y comunicación fluida con tu servicio de prevención.',
              },
            ].map((item, i) => (
              <details key={i} className="card-3d group">
                <summary className="p-6 cursor-pointer list-none flex items-center justify-between gap-4 font-bold text-custom-navy text-lg hover:text-custom-bright transition-colors">
                  {item.q}
                  <svg
                    className="w-5 h-5 flex-shrink-0 transition-transform duration-300 group-open:rotate-180"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="px-6 pb-6 text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                  {item.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="cta-3d py-16 sm:py-24">
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6">
            ¿Listo para delegar la limpieza?
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 mb-10 max-w-2xl mx-auto px-2">
            Deja de preocuparte. Nosotros nos encargamos de todo, legalmente y sin sorpresas.
          </p>
          <Link href="/contacto" className="btn-primary text-base sm:text-xl w-full sm:w-auto">
            Calcular mi presupuesto
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
