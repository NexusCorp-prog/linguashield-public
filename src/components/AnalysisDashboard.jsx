import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { analyzeStream } from '../services/api'
import ProgressBar from './ProgressBar'
import toast from 'react-hot-toast'

export default function AnalysisDashboard({ documentId, onAnalysisComplete }) {
  const { t } = useTranslation()
  const [language, setLanguage] = useState('es')
  const [type, setType] = useState('standard')
  const [progress, setProgress] = useState(0)
  const [status, setStatus] = useState('idle') // idle | streaming | completed | error
  const [streamText, setStreamText] = useState('')

  const handleAnalyze = () => {
    setProgress(0)
    setStatus('streaming')
    setStreamText('')
    analyzeStream(
      documentId,
      language,
      type,
      (token) => {
        setStreamText(prev => prev + token)
        setProgress(prev => Math.min(prev + 10, 90))
      },
      (result) => {
        setProgress(100)
        setStatus('completed')
        onAnalysisComplete?.({ result })
        toast.success('Análisis completado')
      },
      (error) => {
        setStatus('error')
        toast.error(error)
      }
    )
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow space-y-4">
      <div className="flex flex-wrap gap-3">
        <select value={language} onChange={(e) => setLanguage(e.target.value)}
          className="border rounded px-3 py-2 text-sm dark:bg-gray-700 dark:text-white dark:border-gray-600">
          <option value="es">Español</option>
          <option value="en">English</option>
          <option value="de">Deutsch</option>
          <option value="fr">Français</option>
        </select>
        <select value={type} onChange={(e) => setType(e.target.value)}
          className="border rounded px-3 py-2 text-sm dark:bg-gray-700 dark:text-white dark:border-gray-600">
          <option value="standard">Standard</option>
          <option value="gdpr">GDPR</option>
          <option value="deep">Deep</option>
        </select>
        <button
          onClick={handleAnalyze}
          disabled={status === 'streaming'}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 transition"
        >
          {status === 'streaming' ? t('analyze.analyzing') : t('analyze.button')}
        </button>
      </div>
      <ProgressBar progress={progress} status={status} />
      {streamText && (
        <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg max-h-40 overflow-y-auto">
          <pre className="text-sm whitespace-pre-wrap dark:text-gray-200">{streamText}</pre>
        </div>
      )}
    </div>
  )
}