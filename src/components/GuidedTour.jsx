import { useState } from 'react'
import { Joyride } from 'react-joyride'

const steps = [
  {
    target: '.upload-section',
    content: 'Sube tus documentos PDF aquí para analizarlos con IA privada.',
    placement: 'bottom',
  },
  {
    target: '.analysis-section',
    content: 'Selecciona el idioma y tipo de análisis, luego presiona "Analizar".',
    placement: 'bottom',
  },
  {
    target: '.script-section',
    content: 'Describe en lenguaje natural el script que necesitas y la IA lo generará.',
    placement: 'top',
  },
]

export default function GuidedTour() {
  const [run, setRun] = useState(true)

  const handleCallback = (data) => {
    const { status } = data
    if (status === 'finished' || status === 'skipped') setRun(false)
  }

  return (
    <Joyride
      steps={steps}
      run={run}
      continuous
      showProgress
      showSkipButton
      callback={handleCallback}
      styles={{
        options: {
          primaryColor: '#2563eb',
          zIndex: 1000,
        },
      }}
      locale={{
        next: 'Siguiente',
        skip: 'Saltar',
        back: 'Atrás',
        last: 'Finalizar',
      }}
    />
  )
}