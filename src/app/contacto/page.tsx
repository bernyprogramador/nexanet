import type { Metadata } from 'next'
import ContactForm from './ContactForm'

export const metadata: Metadata = {
  title: 'Solicitar Presupuesto de Limpieza en Lleida',
  description: 'Calcula tu tarifa de limpieza en menos de 1 minuto. Respuesta en 24h. Sin compromiso, sin costes ocultos. Cobertura en toda la comarca del Segrià.',
  alternates: { canonical: 'https://www.nexanet.es/contacto' },
}

export default function ContactoPage() {
  return <ContactForm />
}
