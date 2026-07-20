import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { listDocuments, deleteDocument } from '../services/api'
import toast from 'react-hot-toast'
import EmptyState from './EmptyState'
import Skeleton from './Skeleton'

export default function DocumentList({ onSelectDocument }) {
  const { t } = useTranslation()
  const [docs, setDocs] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchDocs = async () => {
    setLoading(true)
    try {
      const data = await listDocuments()
      setDocs(data)
    } catch (err) {
      toast.error('No se pudieron cargar los documentos')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchDocs() }, [])

  const handleDelete = async (id, filename) => {
    toast((t) => (
      <div>
        <p className="mb-2">¿Eliminar <strong>{filename}</strong>?</p>
        <div className="flex gap-2">
          <button
            onClick={async () => {
              toast.dismiss(t.id)
              try {
                await deleteDocument(id)
                setDocs(prev => prev.filter(d => d.document_id !== id))
                toast.success('Documento eliminado')
              } catch (err) {
                toast.error(err.message)
              }
            }}
            className="bg-red-600 text-white px-3 py-1 rounded text-sm"
          >
            Eliminar
          </button>
          <button
            onClick={() => toast.dismiss(t.id)}
            className="bg-gray-300 px-3 py-1 rounded text-sm"
          >
            Cancelar
          </button>
        </div>
      </div>
    ), { duration: 5000 })
  }

  if (loading) {
    return (
      <div className="space-y-3">
        <Skeleton className="h-20 w-full" />
        <Skeleton className="h-20 w-full" />
        <Skeleton className="h-20 w-full" />
      </div>
    )
  }

  if (docs.length === 0) {
    return (
      <EmptyState
        icon="📁"
        title="Sin documentos"
        description="Sube tu primer PDF para empezar a analizar contratos con IA privada."
      />
    )
  }

  return (
    <div className="space-y-2">
      {docs.map(doc => (
        <div key={doc.document_id} className="flex items-center justify-between bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
          <div className="flex-1">
            <p className="font-medium dark:text-white">{doc.filename}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {new Date(doc.created_at).toLocaleString()} – {doc.status}
            </p>
            {doc.analysis_result && (
              <button
                onClick={() => onSelectDocument(doc)}
                className="text-blue-600 text-sm hover:underline mt-1"
              >
                Ver análisis anterior
              </button>
            )}
          </div>
          <button
            onClick={() => handleDelete(doc.document_id, doc.filename)}
            className="text-red-500 hover:text-red-700 ml-4"
            title="Eliminar documento"
            aria-label={`Eliminar ${doc.filename}`}
          >
            🗑️
          </button>
        </div>
      ))}
    </div>
  )
}