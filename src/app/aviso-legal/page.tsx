import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Aviso Legal y Política de Privacidad',
  description: 'Aviso legal, política de privacidad y protección de datos de Nexanet Serveis Lleida conforme al RGPD y la LOPDGDD.',
  robots: { index: false, follow: false },
}

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="mb-10">
    <h2 className="text-xl font-bold text-custom-navy mb-4 pb-2 border-b border-gray-200">{title}</h2>
    <div className="text-gray-600 leading-relaxed space-y-3">{children}</div>
  </div>
)

export default function AvisoLegalPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Header />

      <section className="py-16 bg-gradient-to-br from-custom-navy to-custom-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4">Aviso Legal</h1>
          <p className="text-gray-300 text-lg">Política de Privacidad y Protección de Datos</p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="card-3d p-8 md:p-12">

            <Section title="1. Datos identificativos del titular">
              <p>En cumplimiento del artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y Comercio Electrónico (LSSICE), se informa:</p>
              <ul className="list-disc list-inside space-y-1 mt-2">
                <li><strong>Razón social:</strong> Nexanet Serveis Lleida</li>
                <li><strong>CIF/NIF:</strong> [Número pendiente de confirmación]</li>
                <li><strong>Domicilio social:</strong> Lleida, Segrià, Cataluña</li>
                <li><strong>Correo electrónico:</strong> info@nexanet.es</li>
                <li><strong>Teléfono:</strong> +34 665 89 24 35</li>
                <li><strong>Sitio web:</strong> www.nexanet.es</li>
              </ul>
            </Section>

            <Section title="2. Condiciones de uso">
              <p>El acceso y uso de este sitio web implica la aceptación de las presentes condiciones. El usuario se compromete a hacer un uso adecuado de los contenidos y servicios, no empleándolos para actividades ilícitas o contrarias a la buena fe.</p>
              <p>Nexanet Serveis Lleida se reserva el derecho a modificar los presentes términos sin previo aviso. Las modificaciones serán efectivas desde su publicación en el sitio web.</p>
            </Section>

            <Section title="3. Propiedad intelectual e industrial">
              <p>Todos los contenidos del sitio web (textos, fotografías, gráficos, imágenes, logotipos, marcas, etc.) son propiedad de Nexanet Serveis Lleida o de sus licenciantes, y están protegidos por las leyes de propiedad intelectual e industrial.</p>
              <p>Queda prohibida cualquier reproducción, distribución, comunicación pública o transformación sin autorización expresa del titular.</p>
            </Section>

            <Section title="4. Política de Privacidad y Protección de Datos">
              <p><strong>Responsable del tratamiento:</strong> Nexanet Serveis Lleida (info@nexanet.es)</p>
              <p><strong>Finalidad:</strong> Gestionar las solicitudes de presupuesto y contacto recibidas a través del formulario web; elaborar y enviar presupuestos personalizados; mantener la relación comercial con clientes.</p>
              <p><strong>Base jurídica:</strong> Consentimiento del interesado (art. 6.1.a RGPD) y ejecución de un precontrato o contrato (art. 6.1.b RGPD).</p>
              <p><strong>Destinatarios:</strong> Los datos no serán cedidos a terceros salvo obligación legal. Se podrán compartir con proveedores de servicios tecnológicos (alojamiento web) que actúan como encargados del tratamiento.</p>
              <p><strong>Conservación:</strong> Los datos se conservarán durante el tiempo necesario para la prestación del servicio y durante los plazos legalmente establecidos.</p>
              <p><strong>Derechos:</strong> Puede ejercitar sus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad dirigiéndose a info@nexanet.es, junto con copia de su DNI o documento identificativo equivalente. Si considera que el tratamiento no se ajusta a la normativa, puede presentar reclamación ante la Agencia Española de Protección de Datos (www.aepd.es).</p>
            </Section>

            <Section title="5. Cookies">
              <p>Este sitio web puede utilizar cookies técnicas propias necesarias para el correcto funcionamiento de la web. No se utilizan cookies de seguimiento ni de terceros con finalidad publicitaria sin consentimiento previo.</p>
            </Section>

            <Section title="6. Limitación de responsabilidad">
              <p>Nexanet Serveis Lleida no se hace responsable de los daños y perjuicios causados por el uso del sitio web, ni de los posibles errores en los contenidos. Los presupuestos publicados tienen carácter orientativo y no constituyen oferta vinculante.</p>
            </Section>

            <Section title="7. Legislación aplicable y jurisdicción">
              <p>Las presentes condiciones se rigen por la legislación española. Para la resolución de conflictos, las partes se someten, con renuncia expresa a cualquier otro fuero, a los Juzgados y Tribunales de Lleida.</p>
            </Section>

            <p className="text-sm text-gray-400 mt-8 pt-6 border-t border-gray-100">
              Última actualización: mayo de 2026
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
