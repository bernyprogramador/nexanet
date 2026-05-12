'use client'

import { useState, useRef } from 'react'
import emailjs from '@emailjs/browser'
import Footer from '@/components/Footer'
import Header from '@/components/Header'

const SERVICE_ID  = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID  ?? ''
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? ''
const PUBLIC_KEY  = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY  ?? ''
const WA_PHONE    = '34665892435'

const serviceOptions = [
  { value: 'oficina',    label: 'Oficina / Local' },
  { value: 'nave',       label: 'Nave / Obra' },
  { value: 'comunidad',  label: 'Comunidad de vecinos' },
  { value: 'otros',      label: 'Otros' },
]

type FormData = {
  nombre: string
  telefono: string
  email: string
  servicio: string
  metros: string
  codigoPostal: string
  mensaje: string
  'bot-field': string
}

const empty: FormData = {
  nombre: '', telefono: '', email: '', servicio: '',
  metros: '', codigoPostal: '', mensaje: '', 'bot-field': '',
}

export default function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null)
  const [formData, setFormData] = useState<FormData>(empty)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handle = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))

  /* Abre WhatsApp con el resumen del formulario */
  const openWhatsApp = (d: FormData) => {
    const text = encodeURIComponent(
      `🧹 *Nueva solicitud de presupuesto*\n\n` +
      `👤 *Nombre:* ${d.nombre}\n` +
      `📞 *Teléfono:* ${d.telefono}\n` +
      `✉️ *Email:* ${d.email}\n` +
      `🏢 *Servicio:* ${d.servicio}\n` +
      `📐 *Metros:* ${d.metros} m²\n` +
      `📮 *CP:* ${d.codigoPostal}\n` +
      `💬 *Mensaje:* ${d.mensaje || '—'}`
    )
    window.open(`https://wa.me/${WA_PHONE}?text=${text}`, '_blank')
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (formData['bot-field']) return   // honeypot
    setIsSubmitting(true)
    setError('')

    try {
      /* 1. Enviar email via EmailJS */
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          from_name:    formData.nombre,
          telefono:     formData.telefono,
          reply_to:     formData.email,
          servicio:     formData.servicio,
          metros:       formData.metros,
          codigo_postal: formData.codigoPostal,
          mensaje:      formData.mensaje || '—',
        },
        PUBLIC_KEY
      )

      /* 2. Abrir WhatsApp con los datos */
      openWhatsApp(formData)

      setSubmitted(true)
    } catch (err) {
      console.error(err)
      setError('Error al enviar. Llámanos al +34 665 89 24 35.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
        <Header />
        <section className="py-20 md:py-32">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="card-3d p-8 md:p-12 animate-fade-up">
              <div className="w-24 h-24 bg-gradient-to-br from-accent-400 to-accent-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-[0_8px_0_#059669,0_12px_30px_rgba(16,185,129,0.4)]">
                <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-4xl font-black text-custom-navy mb-4">¡Solicitud recibida!</h2>
              <p className="text-gray-600 text-lg mb-2">Hemos enviado tu consulta por email.</p>
              <p className="text-gray-500 mb-10">También se ha abierto WhatsApp con el resumen — solo tienes que pulsar Enviar.</p>
              <a href="/" className="btn-secondary inline-block px-8 py-4">Volver al inicio</a>
            </div>
          </div>
        </section>
        <Footer />
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Header />

      {/* HERO */}
      <section className="relative py-20 bg-gradient-to-br from-custom-navy via-custom-navy to-custom-navy overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 right-1/4 w-72 h-72 bg-accent-400 rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-1/4 w-72 h-72 bg-accent-400 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block text-accent-400 font-bold text-sm uppercase tracking-wider mb-4">Contacto</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6">
            Calcula tu tarifa exacta
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-accent-400 to-accent-300">en 1 minuto</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
            Rellena el formulario. Te respondemos en menos de 24h.
          </p>
        </div>
      </section>

      {/* FORM */}
      <section className="py-16 -mt-10">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="card-3d p-8 md:p-12 animate-fade-up">
            <div className="text-center mb-10 pb-8 border-b border-gray-100">
              <h2 className="text-2xl font-bold text-custom-navy mb-2">Datos de contacto</h2>
              <p className="text-gray-500 text-sm">* Campos obligatorios</p>
            </div>

            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
              {/* Honeypot */}
              <input type="hidden" name="bot-field" value={formData['bot-field']} onChange={handle} className="hidden" />

              <div>
                <label htmlFor="nombre" className="block text-sm font-bold text-custom-navy mb-2">
                  Empresa / Persona de contacto *
                </label>
                <input type="text" id="nombre" name="nombre" required
                  value={formData.nombre} onChange={handle}
                  className="input-3d" placeholder="Ej: Maria García o Gestoria Lleida S.L." />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="telefono" className="block text-sm font-bold text-custom-navy mb-2">Teléfono *</label>
                  <input type="tel" id="telefono" name="telefono" required
                    value={formData.telefono} onChange={handle}
                    className="input-3d" placeholder="+34 600 000 000" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-bold text-custom-navy mb-2">Email *</label>
                  <input type="email" id="email" name="email" required
                    value={formData.email} onChange={handle}
                    className="input-3d" placeholder="ejemplo@empresa.com" />
                </div>
              </div>

              <div>
                <label htmlFor="servicio" className="block text-sm font-bold text-custom-navy mb-2">¿Qué necesitas limpiar? *</label>
                <select id="servicio" name="servicio" required
                  value={formData.servicio} onChange={handle}
                  className="input-3d bg-gray-50/80">
                  <option value="">Selecciona una opción</option>
                  {serviceOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="metros" className="block text-sm font-bold text-custom-navy mb-2">Metros cuadrados aprox. *</label>
                  <input type="number" id="metros" name="metros" required min="1"
                    value={formData.metros} onChange={handle}
                    className="input-3d" placeholder="Ej: 250" />
                </div>
                <div>
                  <label htmlFor="codigoPostal" className="block text-sm font-bold text-custom-navy mb-2">Código Postal *</label>
                  <input type="text" id="codigoPostal" name="codigoPostal" required
                    pattern="[0-9]{5}" maxLength={5}
                    value={formData.codigoPostal} onChange={handle}
                    className="input-3d" placeholder="Ej: 25001" />
                </div>
              </div>

              <div>
                <label htmlFor="mensaje" className="block text-sm font-bold text-custom-navy mb-2">Detalles adicionales</label>
                <textarea id="mensaje" name="mensaje" rows={4}
                  value={formData.mensaje} onChange={handle}
                  className="input-3d resize-none"
                  placeholder="Frecuencia deseada, horario preferido, materiales especiales..." />
              </div>

              {error && (
                <p className="text-red-500 text-sm text-center bg-red-50 rounded-xl p-3">{error}</p>
              )}

              <div className="pt-4">
                <button type="submit" disabled={isSubmitting}
                  className="w-full btn-primary text-lg py-5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none">
                  {isSubmitting ? (
                    <span className="flex items-center justify-center gap-3">
                      <svg className="animate-spin h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Enviando...
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      Enviar solicitud
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                      </svg>
                    </span>
                  )}
                </button>
              </div>
            </form>

            <p className="text-xs text-gray-400 text-center mt-6 leading-relaxed">
              Al enviar aceptas que Nexanet Serveis se ponga en contacto contigo.
              Datos tratados conforme a nuestra{' '}
              <a href="/aviso-legal" className="underline hover:text-custom-bright transition-colors">Política de Privacidad</a>.
            </p>
          </div>
        </div>
      </section>

      {/* TRUST BADGES */}
      <section className="py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z', label: 'Respuesta en 24h' },
              { icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z', label: 'Sin compromiso' },
              { icon: 'M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z', label: 'Sin coste oculto' },
              { icon: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z', label: 'Zona del Segrià' },
            ].map(badge => (
              <div key={badge.label} className="card-3d p-4 flex items-center gap-4 sm:flex-col sm:items-center sm:gap-3 sm:p-6 sm:text-center">
                <div className="w-12 h-12 sm:w-14 sm:h-14 flex-shrink-0 bg-accent-100 rounded-2xl flex items-center justify-center sm:mx-auto icon-3d">
                  <svg className="w-6 h-6 sm:w-8 sm:h-8 text-accent-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={badge.icon} />
                  </svg>
                </div>
                <p className="font-bold text-custom-navy text-sm sm:text-base">{badge.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
