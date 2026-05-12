import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import OptimizedImage from '@/components/OptimizedImage'

export const metadata: Metadata = {
  title: 'Servicios de Limpieza en Lleida',
  description: 'Limpieza de oficinas desde 115€/mes, finales de obra desde 3,10€/m² y comunidades desde 65€/mes en Lleida. Sin costes ocultos ni contratos abusivos.',
  alternates: { canonical: 'https://www.nexanet.es/servicios' },
}

const services = [
  {
    id: 'oficinas',
    badge: 'Oficinas y Locales',
    image: '/images/limpieza-oficinas.jpg',
    imageAlt: 'Limpieza de oficinas y locales comerciales',
    title: 'Mantenimiento para empresas.',
    description: 'Nos adaptamos a tus horarios para no interrumpir tu actividad. Tarifa plana mensual sin sorpresas. Equipo propio y uniformado.',
    bullets: ['Servicio en horario fuera de oficina', 'Tarifa plana mensual sin letra pequeña', 'Equipo propio y uniformado con EPI'],
    price: 'Desde 115 € / mes',
    cta: 'Cotizar mi oficina',
    fallbackGradient: 'from-blue-200 to-blue-400',
  },
  {
    id: 'obras',
    badge: 'Finales de Obra',
    image: '/images/limpieza-obras.jpg',
    imageAlt: 'Limpieza técnica post-construcción',
    title: 'Limpieza técnica post-construcción.',
    description: 'Eliminación de polvo, escombros ligeros y acondicionamiento industrial. Tus obras entregadas a tiempo, con toda la documentación PRL en regla.',
    bullets: ['Documentación PRL y CAE en regla', 'Entrega puntual garantizada', 'Presupuesto por m² sin sorpresas'],
    price: 'Desde 3,10 € / m²',
    cta: 'Solicitar visita técnica',
    fallbackGradient: 'from-amber-200 to-amber-400',
  },
  {
    id: 'comunidades',
    badge: 'Comunidades de Propietarios',
    image: '/images/limpieza-comunidades.jpg',
    imageAlt: 'Comunidades de propietarios',
    title: 'Planes completos para comunidades de propietarios.',
    description: 'Dile a tu administrador de fincas que deje de pagar facturas infladas. Cubrimos pasillos, portales y ascensores sin anexos ocultos.',
    bullets: ['Pasillos, portales y ascensores incluidos', 'Factura única sin extras sorpresa', 'Compatible con plataformas de gestión'],
    price: 'Desde 65 € / mes',
    cta: 'Mejorar el precio de mi comunidad',
    fallbackGradient: 'from-custom-light to-custom-bright',
  },
  {
    id: 'eventos',
    badge: 'Post-Eventos',
    image: '/images/postevento.png',
    imageAlt: 'Limpieza después de eventos, bodas y congresos',
    title: 'Limpieza Post-Eventos.',
    description: 'Después de cada evento, el espacio tiene que quedar como si nunca hubiese pasado nada. Gestionamos la limpieza tras bodas, congresos, ferias y celebraciones de empresa con rapidez y discreción.',
    bullets: ['Actuación en menos de 24h tras el evento', 'Recogida selectiva y gestión de residuos', 'Disponibilidad fines de semana y festivos'],
    price: 'Presupuesto a medida',
    cta: 'Solicitar presupuesto de evento',
    fallbackGradient: 'from-purple-200 to-purple-400',
  },
]

export default function ServiciosPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Header />

      {/* HERO SECTION */}
      <section className="relative py-24 bg-gradient-to-br from-custom-navy via-custom-black to-custom-navy overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent-400 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-400 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block text-accent-400 font-bold text-sm uppercase tracking-wider mb-4">
            Nuestros Servicios
          </span>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6">
            Limpieza Profesional
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
            Precios competitivos sin comprometer la calidad. Sin costes ocultos, sin contratos abusivos.
          </p>
        </div>
      </section>

      {/* SERVICES SECTIONS */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">

            {services.map((service, index) => (
              <div
                key={service.id}
                id={service.id}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Image - 3D Effect */}
                <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="image-3d h-80 md:h-96 lg:h-[450px]">
                    {service.image ? (
                      <OptimizedImage
                        src={service.image}
                        alt={service.imageAlt}
                        fill
                        className="object-cover"
                        fallbackGradient={service.fallbackGradient}
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-custom-blue to-custom-navy flex items-center justify-center">
                        <svg className="w-32 h-32 text-white/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                      </div>
                    )}
                  </div>
                </div>

                {/* Content - 3D Card */}
                <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="card-3d p-8 lg:p-10">
                    <span className="inline-block bg-accent-100 text-accent-600 font-black text-base uppercase tracking-widest px-4 py-2 rounded-full mb-6">
                      {service.badge}
                    </span>

                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-custom-navy mb-6 leading-tight">
                      {service.title}
                    </h2>

                    <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                      {service.description}
                    </p>

                    <ul className="space-y-2 mb-8">
                      {service.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-center gap-3 text-gray-700">
                          <span className="flex-shrink-0 w-5 h-5 rounded-full bg-accent-100 text-accent-500 flex items-center justify-center text-xs font-bold">✓</span>
                          {bullet}
                        </li>
                      ))}
                    </ul>

                    <div className="mb-8">
                      <span className="text-sm text-gray-500 uppercase tracking-wide font-semibold">
                        Precio orientativo
                      </span>
                      <p className="price-anchor">{service.price}</p>
                    </div>

                    <Link href="/contacto" className="btn-primary text-lg px-8 py-4">
                      {service.cta}
                    </Link>
                  </div>
                </div>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="promo-3d py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            ¿No encuentras lo que necesitas?
          </h2>
          <p className="text-xl mb-10 opacity-90">
            Contacta con nosotros y te preparamos una propuesta personalizada.
          </p>
          <Link href="/contacto" className="inline-block bg-white text-custom-navy font-bold px-12 py-5 rounded-full hover:bg-gray-50 transition-all shadow-xl text-lg">
            Solicitar Presupuesto Personalizado
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
