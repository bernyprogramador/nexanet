import type { Metadata } from 'next'
import './globals.css'
import WhatsAppButton from '@/components/WhatsAppButton'

const siteUrl = 'https://www.nexanet.es'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Nexanet Serveis | Limpieza Profesional en Lleida',
    template: '%s | Nexanet Serveis Lleida',
  },
  description: 'Empresa de limpieza corporativa de nueva generación en Lleida. Personal propio y asegurado. Oficinas, comunidades y finales de obra. PRL al 100%. Sin costes ocultos.',
  keywords: ['limpieza profesional Lleida', 'empresa limpieza Lleida', 'limpieza oficinas Lleida', 'limpieza comunidades Lleida', 'limpieza obras Lleida', 'facility management Lleida', 'PRL CAE limpieza', 'Nexanet Serveis'],
  authors: [{ name: 'Nexanet Serveis Lleida' }],
  creator: 'Nexanet Serveis Lleida',
  publisher: 'Nexanet Serveis Lleida',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: siteUrl,
    siteName: 'Nexanet Serveis Lleida',
    title: 'Nexanet Serveis | Limpieza Profesional en Lleida',
    description: 'Empresa de limpieza corporativa en Lleida. Personal propio, asegurado y legal. Cumplimiento PRL y CAE. Sin costes ocultos.',
    images: [
      {
        url: '/images/hero-flota.jpg',
        width: 1200,
        height: 630,
        alt: 'Nexanet Serveis - Limpieza Profesional en Lleida',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nexanet Serveis | Limpieza Profesional en Lleida',
    description: 'Empresa de limpieza corporativa en Lleida. PRL, CAE y personal propio. Sin costes ocultos.',
    images: ['/images/hero-flota.jpg'],
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': siteUrl,
  name: 'Nexanet Serveis Lleida',
  description: 'Empresa de limpieza corporativa en Lleida. Personal propio, asegurado y legal. Cumplimiento PRL y CAE.',
  url: siteUrl,
  telephone: '+34665892435',
  email: 'info@nexanet.es',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Lleida',
    addressRegion: 'Cataluña',
    postalCode: '25001',
    addressCountry: 'ES',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: '41.6176',
    longitude: '0.6200',
  },
  areaServed: {
    '@type': 'AdministrativeArea',
    name: 'Segrià, Lleida',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:00',
      closes: '18:00',
    },
  ],
  priceRange: '€€',
  image: `${siteUrl}/images/hero-flota.jpg`,
  sameAs: [],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-gray-50 text-custom-navy">
        {children}
        <WhatsAppButton />
      </body>
    </html>
  )
}
