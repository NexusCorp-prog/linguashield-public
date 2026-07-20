import { jsPDF } from 'jspdf'
import { useTranslation } from 'react-i18next'

export default function ExportPDFButton({ analysisResult, filename }) {
  const { t } = useTranslation()

  const handleExport = () => {
    const doc = new jsPDF()
    doc.setFontSize(16)
    doc.text(`Informe de análisis: ${filename || 'Documento'}`, 20, 20)
    doc.setFontSize(12)
    let y = 30
    const lineHeight = 7

    if (analysisResult?.summary) {
      doc.text('Resumen ejecutivo:', 20, y)
      y += lineHeight
      const lines = doc.splitTextToSize(analysisResult.summary, 170)
      doc.text(lines, 20, y)
      y += lines.length * lineHeight + 5
    }

    if (analysisResult?.risks?.length) {
      doc.text('Riesgos detectados:', 20, y)
      y += lineHeight
      analysisResult.risks.forEach(risk => {
        doc.text(`- ${risk.severity.toUpperCase()}: ${risk.clause}`, 25, y)
        y += lineHeight
      })
      y += 5
    }

    if (analysisResult?.abusive_clauses?.length) {
      doc.text('Cláusulas abusivas:', 20, y)
      y += lineHeight
      analysisResult.abusive_clauses.forEach(clause => {
        doc.text(`- ${clause.clause}: ${clause.reason}`, 25, y)
        y += lineHeight
      })
      y += 5
    }

    if (analysisResult?.gdpr_compliance) {
      doc.text(`Cumplimiento GDPR: ${analysisResult.gdpr_compliance.status}`, 20, y)
      y += lineHeight
    }

    doc.save(`analisis-${filename || 'documento'}.pdf`)
  }

  return (
    <button
      onClick={handleExport}
       aria-label={`Exportar análisis de ${filename || 'documento'} a PDF`}
      className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 text-sm"
    >
      📥 Exportar PDF
    </button>
  )
}