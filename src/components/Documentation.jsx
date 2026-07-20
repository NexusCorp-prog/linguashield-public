import { useState } from 'react'
import { useTranslation } from 'react-i18next'

const sections = [
  {
    id: 'getting-started',
    title: 'Primeros pasos',
    content: `Para empezar a usar LinguaShield, sigue estos pasos:
1. Regístrate o inicia sesión.
2. Sube un documento PDF desde la sección "Subir documento".
3. Selecciona el idioma y tipo de análisis.
4. Haz clic en "Analizar" y espera el informe.
5. Opcional: genera scripts personalizados con el asistente de código.`
  },
  {
    id: 'upload',
    title: 'Subida de documentos',
    content: `Formatos soportados: PDF, PNG, JPEG, TIFF. Tamaño máximo: 50 MB (plan Legal) o 50 MB (plan Pro). Documentos escaneados: LinguaShield aplica OCR automáticamente si el PDF no contiene texto digital.`
  },
  {
    id: 'analysis',
    title: 'Tipos de análisis',
    content: `Standard: detección de riesgos y cláusulas abusivas. GDPR: análisis específico de cumplimiento con el Reglamento General de Protección de Datos. Deep: análisis exhaustivo con checklist personalizado.`
  },
  {
    id: 'scripts',
    title: 'Asistente de código',
    content: `Describe en lenguaje natural lo que necesitas y la IA generará un script Python listo para usar. Ejemplo: "Extrae todas las cláusulas de confidencialidad y guárdalas en un CSV".`
  },
  {
    id: 'privacy',
    title: 'Privacidad y seguridad',
    content: `LinguaShield procesa todos los documentos 100% en tu servidor. Ningún dato sale a la nube. Cifrado AES-256 en reposo, TLS 1.3 en tránsito, autenticación JWT.`
  },
]

export default function Documentation() {
  const { t } = useTranslation()
  const [active, setActive] = useState(sections[0].id)

  const currentSection = sections.find(s => s.id === active)

  return (
    <div className="max-w-5xl mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold mb-8 dark:text-white">📚 Documentación</h1>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <nav className="space-y-2">
          {sections.map(section => (
            <button
              key={section.id}
              onClick={() => setActive(section.id)}
              className={`block w-full text-left px-4 py-2 rounded-lg text-sm transition ${
                active === section.id
                  ? 'bg-blue-600 text-white'
                  : 'hover:bg-gray-100 dark:hover:bg-gray-800 dark:text-gray-300'
              }`}
            >
              {section.title}
            </button>
          ))}
        </nav>
        <div className="md:col-span-3 bg-white dark:bg-gray-800 rounded-xl p-8 shadow">
          <h2 className="text-2xl font-bold mb-6 dark:text-white">{currentSection?.title}</h2>
          <div className="prose dark:prose-invert max-w-none whitespace-pre-line text-gray-700 dark:text-gray-300">
            {currentSection?.content}
          </div>
        </div>
      </div>
    </div>
  )
}