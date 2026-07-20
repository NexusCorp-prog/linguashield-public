import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useApp } from '../context/AppContext'
import { useEffect } from 'react'

export default function LandingPage() {
  const { t } = useTranslation()
  const { token } = useApp()

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* ───── HÉROE ───── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djJINnYtMmgzMHptMCA0djJINnYtMmgzMHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-30"></div>
        <div className="max-w-6xl mx-auto px-4 py-20 md:py-32 relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
              {t('app.title')}
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-10 max-w-3xl mx-auto">
              Auditoría legal con IA 100 % local. Tus documentos nunca salen de tu servidor. GDPR‑ready.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                to={token ? "/app" : "/login"}
                className="bg-white text-blue-900 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-50 transition shadow-lg"
              >
                {token ? 'Ir al dashboard' : 'Empezar ahora'}
              </Link>
              <a
                href="#features"
                className="border-2 border-white/50 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white/10 transition"
              >
                Ver características
              </a>
            </div>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-slate-50 to-transparent"></div>
      </section>

      {/* ───── CARACTERÍSTICAS ───── */}
      <section id="features" className="py-20 max-w-6xl mx-auto px-4">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeIn}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
            ¿Por qué LinguaShield?
          </h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            La única plataforma de auditoría legal que combina inteligencia artificial avanzada con privacidad total.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: '🔒', title: 'Privacidad Total', desc: 'IA 100 % local. Tus documentos nunca salen de tu servidor. Cumplimiento GDPR inquebrantable.' },
            { icon: '🌍', title: '30+ Idiomas', desc: 'Analiza contratos en cualquier idioma. Interfaz multilingüe y detección automática del idioma del documento.' },
            { icon: '⚡', title: 'Resultados en segundos', desc: 'Informes detallados con riesgos, cláusulas abusivas y recomendaciones en menos de 60 segundos.' },
            { icon: '💰', title: '10× más barato', desc: 'Desde $29/mes frente a competidores que cobran $500+. Democratizamos la auditoría legal con IA.' },
            { icon: '🛡️', title: 'Seguridad empresarial', desc: 'Cifrado AES‑256, JWT, HTTPS, CSP. Tus datos están más seguros que en la nube de cualquier proveedor.' },
            { icon: '🤖', title: 'Asistente de código', desc: 'Genera scripts personalizados con IA local para automatizar tareas repetitivas de extracción de datos.' },
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { delay: i * 0.1 } } }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition border border-gray-100"
            >
              <span className="text-4xl mb-4 block">{feature.icon}</span>
              <h3 className="text-xl font-bold text-slate-800 mb-3">{feature.title}</h3>
              <p className="text-slate-500">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ───── CÓMO FUNCIONA ───── */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">¿Cómo funciona?</h2>
            <p className="text-lg text-slate-500 max-w-2xl mx-auto">Tres pasos para blindar tus contratos con IA privada.</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: '1', title: 'Sube tu contrato', desc: 'Arrastra y suelta tu PDF. LinguaShield extrae el texto automáticamente, incluso de documentos escaneados.' },
              { step: '2', title: 'La IA lo analiza', desc: 'Nuestro modelo local revisa cada cláusula en busca de riesgos, cláusulas abusivas y cumplimiento normativo.' },
              { step: '3', title: 'Obtén tu informe', desc: 'Recibe un informe detallado con recomendaciones accionables. Todo procesado en tu propio servidor.' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0, transition: { delay: i * 0.2 } } }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-blue-100 text-blue-800 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">{item.step}</div>
                <h3 className="text-xl font-bold text-slate-800 mb-3">{item.title}</h3>
                <p className="text-slate-500">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── PRECIOS ───── */}
      <section id="pricing" className="py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">Planes</h2>
            <p className="text-lg text-slate-500 max-w-2xl mx-auto">Elige el plan que mejor se adapte a tus necesidades. Todos incluyen procesamiento 100 % local.</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { name: 'Standart', price: '$29/mes', features: ['30 idiomas', 'Detección GDPR', 'Informes básicos', 'Asistente de código estándar'], cta: 'Empezar con Legal', popular: false },
              { name: 'DevSec-Pro', price: '$99/mes', features: ['Todo lo de Standart', 'Escaneo de repositorios', 'Modelo de código avanzado', 'Sandbox de ejecución'], cta: 'Empezar con DevSec-Pro', popular: true },
              { name: 'Legal-Pro', price: '299/mes', features: ['Todo lo de DevSec-Pro', 'Soporte prioritario', 'Modelos personalizados', 'Consultoría in‑situ'], cta: 'Empezar con Legal-Pro', popular: false },
            ].map((plan, i) => (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { delay: i * 0.1 } } }}
                className={`bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition border-2 ${plan.popular ? 'border-blue-600 relative' : 'border-gray-100'}`}
              >
                {plan.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-semibold">Más popular</span>
                )}
                <h3 className="text-2xl font-bold text-slate-800 mb-2">{plan.name}</h3>
                <p className="text-4xl font-extrabold text-blue-700 mb-6">{plan.price}</p>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feat, j) => (
                    <li key={j} className="flex items-center gap-2 text-slate-600">
                      <span className="text-green-500">✓</span> {feat}
                    </li>
                  ))}
                </ul>
                <Link
                  to={token ? "/app" : "/login"}
                  className={`block text-center py-3 rounded-lg font-semibold transition ${plan.popular ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-100 text-slate-800 hover:bg-gray-200'}`}
                >
                  {plan.cta}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── TESTIMONIOS ───── */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">Lo que dicen nuestros clientes</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { quote: '"LinguaShield nos ha permitido auditar contratos en 5 idiomas sin preocuparnos por el GDPR. La instalación fue increíblemente sencilla."', author: 'María García', role: 'Directora Legal, FinTech española' },
              { quote: '"El asistente de código nos ahorra horas de trabajo repetitivo. Generamos scripts de extracción en segundos y todo queda en nuestros servidores."', author: 'Thomas Müller', role: 'CTO, Startup alemana' },
              { quote: '"Probamos Ironclad y costaba una fortuna. LinguaShield nos da la misma seguridad por una fracción del precio. Imprescindible para pymes."', author: 'Sophie Dubois', role: 'CEO, Consultora francesa' },
            ].map((t, i) => (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { delay: i * 0.1 } } }}
                className="bg-slate-50 rounded-2xl p-8 border border-gray-100"
              >
                <p className="text-slate-600 italic mb-6">{t.quote}</p>
                <div>
                  <p className="font-semibold text-slate-800">{t.author}</p>
                  <p className="text-sm text-slate-500">{t.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── CTA FINAL ───── */}
      <section className="py-20 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
          >
            <h2 className="text-3xl md:text-5xl font-extrabold mb-6">¿Listo para blindar tus contratos?</h2>
            <p className="text-xl text-blue-100 mb-10">Empieza hoy mismo. Sin envío de datos a la nube. Sin compromiso.</p>
            <Link
              to={token ? "/app" : "/login"}
              className="inline-block bg-white text-blue-900 px-10 py-4 rounded-lg font-bold text-lg hover:bg-blue-50 transition shadow-xl"
            >
              {token ? 'Ir al dashboard' : 'Comenzar ahora'}
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ───── FOOTER ───── */}
      <footer className="bg-slate-900 text-slate-400 py-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-sm mb-2">© {new Date().getFullYear()} LinguaShield. Todos los derechos reservados.</p>
          <p className="text-xs text-slate-500">Procesamiento 100 % local · GDPR · CCPA · LGPD · ISO 27001</p>
        </div>
      </footer>
    </div>
  )
}