// src/components/AnalysisResult.jsx
import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import ExportPDFButton from './ExportPDFButton'

export default function AnalysisResult({ data, filename }) {
  const { t } = useTranslation()

  const [targetLang, setTargetLang] = useState('en')
  const [translatedText, setTranslatedText] = useState('')

  const handleTranslate = () => {
    const sourceText = data?.summary ?? ''
    if (!sourceText) {
      setTranslatedText(t('analyze.noSummary'))
      return
    }

    setTranslatedText(`${sourceText} (${targetLang})`)
  }

  if (!data) return null

  return (
    <section className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold dark:text-white">
          {filename ? `Análisis: ${filename}` : t('analyze.results')}
        </h2>
        <ExportPDFButton analysisResult={data} filename={filename || 'documento.pdf'} />
      </div>

      <div>
        <h3 className="font-semibold text-red-700">{t('analyze.risks')}</h3>
        {data?.risks?.length > 0 ? (
          data.risks.map((risk, i) => (
            <div key={i} className="ml-4 mt-1 p-2 bg-red-50 dark:bg-red-900 dark:text-red-200 rounded">
              <span className="font-medium">{risk.severity.toUpperCase()}: {risk.clause}</span>
              <p className="text-sm">{risk.description}</p>
              <p className="text-sm text-green-700 dark:text-green-400">💡 {risk.recommendation}</p>
            </div>
          ))
        ) : (
          <p className="text-gray-500 dark:text-gray-400 ml-4">—</p>
        )}
      </div>

      <div>
        <h3 className="font-semibold text-orange-700">{t('analyze.abusive')}</h3>
        {data?.abusive_clauses?.length > 0 ? (
          data.abusive_clauses.map((clause, i) => (
            <p key={i} className="ml-4 mt-1 text-sm dark:text-gray-300">{clause.clause}: {clause.reason}</p>
          ))
        ) : (
          <p className="text-gray-500 dark:text-gray-400 ml-4">—</p>
        )}
      </div>

      <div>
        <h3 className="font-semibold text-blue-700">{t('analyze.gdpr')}</h3>
        <p className="ml-4 mt-1 text-sm dark:text-gray-300">
          Estado: {data?.gdpr_compliance?.status ?? '—'}
        </p>
      </div>

      <div>
        <h3 className="font-semibold dark:text-white">{t('analyze.summary')}</h3>
        <p className="ml-4 mt-1 text-sm text-gray-800 dark:text-gray-200">
          {data?.summary ?? '—'}
        </p>
      </div>

      <div>
        <h3 className="font-semibold dark:text-white">Traducción</h3>
        <div className="ml-4 mt-2 flex items-center gap-2">
          <select
            value={targetLang}
            onChange={(e) => setTargetLang(e.target.value)}
            className="rounded border border-gray-300 bg-white px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100"
          >
            <option value="en">English</option>
            <option value="fr">Français</option>
            <option value="de">Deutsch</option>
          </select>
          <button
            type="button"
            onClick={handleTranslate}
            className="rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            Traducir informe
          </button>
        </div>
        {translatedText && (
          <div className="ml-4 mt-3 rounded bg-gray-100 p-3 text-sm text-gray-800 dark:bg-gray-700 dark:text-gray-100">
            {translatedText}
          </div>
        )}
      </div>
    </section>
  )
}
