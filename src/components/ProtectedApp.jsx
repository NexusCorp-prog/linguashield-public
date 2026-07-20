import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import Layout from './Layout'
import FileUpload from './FileUpload'
import AnalysisDashboard from './AnalysisDashboard'
import ScriptGenerator from './ScriptGenerator'
import DocumentList from './DocumentList'
import ExportPDFButton from './ExportPDFButton'
import GuidedTour from './GuidedTour'
import { useApp } from '../context/AppContext'
import AnalysisResult from './AnalysisResult'
import ChecklistManager from './ChecklistManager'
import StatsDashboard from './StatsDashboard'
import CompareView from './CompareView'
import RepoScanner from './RepoScanner'
import { registerPushNotifications } from '../services/notifications'
import { useEffect } from 'react'

export default function ProtectedApp() {
  const { t, i18n } = useTranslation()
  const { user } = useApp()
  const [currentDoc, setCurrentDoc] = useState(null)         // recién subido
  const [analysisResult, setAnalysisResult] = useState(null)  // resultado del análisis actual
  const [selectedDoc, setSelectedDoc] = useState(null)        // documento del historial

  const changeLanguage = (lng) => i18n.changeLanguage(lng)

  useEffect(() => {
    registerPushNotifications()
  }, [])

  return (
    <Layout>
      <GuidedTour />
      <div className="max-w-4xl mx-auto px-4 py-8 space-y-12">
        {/* Selector de idioma */}
        <div className="flex justify-end gap-2">
          <select
            value={i18n.language}
            onChange={(e) => changeLanguage(e.target.value)}
            className="border rounded px-3 py-2 text-sm dark:bg-gray-700 dark:text-white dark:border-gray-600"
          >
            {Object.keys(i18n.options.resources).map((lng) => (
              <option key={lng} value={lng}>{t(`language.${lng}`)}</option>
          ))}
          </select>
        </div>
          <StatsDashboard />
                  {/* Comparador de versiones */}
        <section>
          <CompareView />
        </section>
                {/* Escaneo de repositorios (DevSec Pro) */}
        <section>
          <RepoScanner />
        </section>
        {/* Lista de documentos */}
        <section>
          <h2 className="text-2xl font-bold mb-4 dark:text-white">Mis documentos</h2>
          <DocumentList onSelectDocument={setSelectedDoc} />
        </section>

        {/* Subida de documento */}
        <section className="upload-section">
          <h2 className="text-2xl font-bold mb-4 dark:text-white">{t('upload.title')}</h2>
          <FileUpload onUploadSuccess={setCurrentDoc} />
        </section>

        {/* Análisis del documento recién subido */}
        {currentDoc && (
          <section className="analysis-section">
            <h2 className="text-2xl font-bold mb-4 dark:text-white">{t('analyze.title')}</h2>
            <AnalysisDashboard
              documentId={currentDoc.document_id}
              onAnalysisComplete={setAnalysisResult}
            />
          </section>
        )}

        {/* Resultados del análisis actual */}
        {analysisResult?.result && (
          <AnalysisResult
            data={analysisResult.result}
            filename={currentDoc?.filename}
            t={t}
          />
        )}

        {/* Resultados de un documento del historial */}
        {selectedDoc?.analysis_result && (
          <AnalysisResult
            data={selectedDoc.analysis_result}
            filename={selectedDoc.filename}
            t={t}
          />
        )}
        <ChecklistManager /> 
        {/* Generador de scripts */}
        <section className="script-section">
          <h2 className="text-2xl font-bold mb-4 dark:text-white">{t('script.title')}</h2>
          <ScriptGenerator />
        </section>
      </div>
    </Layout>
  )
}