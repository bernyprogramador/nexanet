import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import OptimizedImage from '@/components/OptimizedImage'

export const metadata: Metadata = {
  title: 'Sobre Nosotros | Nexanet Serveis Lleida',
  description: 'Somos una empresa de limpieza de nueva generación en Lleida. Personal propio y asegurado, precios transparentes, cumplimiento PRL al 100%. Sin costes ocultos.',
  alternates: { canonical: 'https://www.nexanet.es/sobre-nosotros' },
}

const values = [
  {
    title: 'Personal propio y asegurado',
    description: 'Nunca subcontratamos. Todos nuestros operarios son equipo Nexanet: contratados, uniformados y con Seguro de Responsabilidad Civil. Tú sabes siempre quién entra en tus instalaciones.',
    icon: (
      <svg className="w-10 h-10 text-custom-bright" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    color: 'blue',
  },
  {
    title: 'Precios sin letra pequeña',
    description: 'Tarifa plana mensual, factura única y contratos transparentes. Lo que acordamos es lo que pagas, mes a mes, sin extras ni cargos sorpresa al final del periodo.',
    icon: (
      <svg className="w-10 h-10 text-accent-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    color: 'accent',
  },
  {
    title: 'Normativa siempre al día',
    description: 'Operamos con PRL, CAE y EPIs en regla. No porque nos lo pidan, sino porque creemos que es la única forma correcta de trabajar. Tu empresa nunca asume riesgos por nuestra parte.',
    icon: (
      <svg className="w-10 h-10 text-accent-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
    color: 'accent',
  },
]

export default function SobreNosotrosPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Header />

      {/* HERO */}
      <section className="relative py-24 bg-gradient-to-br from-custom-navy via-custom-black to-custom-navy overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-1/4 w-80 h-80 bg-custom-bright rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-1/4 w-80 h-80 bg-accent-400 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block text-custom-bright font-bold text-sm uppercase tracking-wider mb-4">
            Quiénes somos
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight">
            Limpieza profesional adaptada
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-custom-bright to-custom-light">
              a los nuevos tiempos.
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
            El sector evoluciona. Nosotros también. Nacemos para hacerlo diferente.
          </p>
        </div>
      </section>

      {/* SPLIT SECTION */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <span className="inline-block text-accent-500 font-bold text-sm uppercase tracking-wider mb-4">
                Por qué elegirnos
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-custom-navy mb-8 leading-tight">
                No es solo cuestión de precio
              </h2>

              <div className="space-y-5">
                {values.map((point, index) => (
                  <div key={index} className="card-3d p-6 flex gap-5">
                    <div className={`flex-shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center ${
                      point.color === 'blue'
                        ? 'bg-custom-light/20 shadow-[0_4px_12px_rgba(113,150,237,0.3)]'
                        : 'bg-accent-100 shadow-[0_4px_12px_rgba(16,185,129,0.3)]'
                    }`}>
                      {point.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-custom-navy mb-2">{point.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{point.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10">
                <Link href="/contacto" className="btn-primary text-lg px-8 py-4">
                  Solicitar presupuesto
                </Link>
              </div>
            </div>

            {/* Image */}
            <div className="relative">
              <div className="image-3d h-96 lg:h-[500px]">
                <OptimizedImage
                  src="/images/seguridad-prl.jpg"
                  alt="Equipo Nexanet Serveis trabajando en instalaciones"
                  fill
                  className="object-cover"
                  fallbackGradient="from-custom-blue to-custom-navy"
                />
              </div>
              <div className="badge-3d absolute -bottom-6 -left-6">
                <p className="text-4xl font-black">100%</p>
                <p className="text-sm">Equipo propio</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-16 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="stat-3d text-center">
              <p className="text-5xl md:text-6xl font-black text-accent-400 mb-2">100%</p>
              <p className="text-gray-300 font-medium">Personal asegurado</p>
            </div>
            <div className="stat-3d text-center">
              <p className="text-5xl md:text-6xl font-black text-accent-400 mb-2">24h</p>
              <p className="text-gray-300 font-medium">Respuesta máxima</p>
            </div>
            <div className="stat-3d text-center">
              <p className="text-5xl md:text-6xl font-black text-accent-400 mb-2">0</p>
              <p className="text-gray-300 font-medium">Costes ocultos</p>
            </div>
            <div className="stat-3d text-center">
              <p className="text-5xl md:text-6xl font-black text-accent-400 mb-2">100%</p>
              <p className="text-gray-300 font-medium">Cumplimiento PRL</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-3d py-20 sm:py-24">
        <div className="relative max-w-4xl mx-auto px-6 sm:px-8 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-6">
            ¿Listo para trabajar con nosotros?
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 mb-10 max-w-xl mx-auto">
            Pídenos presupuesto. Sin compromiso, sin letra pequeña, sin sorpresas.
          </p>
          <Link href="/contacto" className="btn-primary text-lg px-10 py-5">
            Calcular mi presupuesto
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
