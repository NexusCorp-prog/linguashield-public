import { useState, useEffect } from 'react'
import { compareDocuments } from '../services/api'
import { listDocuments } from '../services/api'
import toast from 'react-hot-toast'

export default function CompareView() {
  const [documents, setDocuments] = useState([])
  const [oldId, setOldId] = useState('')
  const [newId, setNewId] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    listDocuments().then(setDocuments).catch(() => {})
  }, [])

  const handleCompare = async () => {
    if (!oldId || !newId) {
      toast.error('Selecciona ambos documentos')
      return
    }
    setLoading(true)
    setResult(null)
    try {
      const data = await compareDocuments(oldId, newId)
      setResult(data.comparison)
    } catch (err) {
      toast.error(err.message)
    } finally {
      setLoading(false)
    }
  }

  const docOptions = documents.map(d => (
    <option key={d.document_id} value={d.document_id}>{d.filename}</option>
  ))

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow space-y-6">
      <h2 className="text-xl font-bold dark:text-white">Comparar versiones de contratos</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium dark:text-white mb-1">Versión anterior</label>
          <select value={oldId} onChange={e => setOldId(e.target.value)}
            className="w-full border rounded px-3 py-2 dark:bg-gray-700 dark:text-white dark:border-gray-600">
            <option value="">-- Selecciona --</option>
            {docOptions}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium dark:text-white mb-1">Versión nueva</label>
          <select value={newId} onChange={e => setNewId(e.target.value)}
            className="w-full border rounded px-3 py-2 dark:bg-gray-700 dark:text-white dark:border-gray-600">
            <option value="">-- Selecciona --</option>
            {docOptions}
          </select>
        </div>
      </div>

      <button onClick={handleCompare} disabled={loading || !oldId || !newId}
        className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 disabled:opacity-50">
        {loading ? 'Comparando...' : 'Comparar versiones'}
      </button>

      {result && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h3 className="font-semibold text-green-700 dark:text-green-400 mb-2">✅ Añadido</h3>
            {result.added?.length > 0 ? (
              result.added.map((item, i) => (
                <div key={i} className="bg-green-50 dark:bg-green-900 p-3 rounded mb-2">
                  <p className="text-sm dark:text-green-200">{item.text}</p>
                  <span className="text-xs text-green-600 dark:text-green-400">{item.location}</span>
                </div>
              ))
            ) : <p className="text-gray-500 dark:text-gray-400">Sin adiciones</p>}
          </div>
          <div>
            <h3 className="font-semibold text-red-700 dark:text-red-400 mb-2">❌ Eliminado</h3>
            {result.removed?.length > 0 ? (
              result.removed.map((item, i) => (
                <div key={i} className="bg-red-50 dark:bg-red-900 p-3 rounded mb-2">
                  <p className="text-sm dark:text-red-200">{item.text}</p>
                  <span className="text-xs text-red-600 dark:text-red-400">{item.location}</span>
                </div>
              ))
            ) : <p className="text-gray-500 dark:text-gray-400">Sin eliminaciones</p>}
          </div>
          {result.modified?.length > 0 && (
            <div className="md:col-span-2">
              <h3 className="font-semibold text-yellow-700 dark:text-yellow-400 mb-2">⚠️ Modificado</h3>
              {result.modified.map((item, i) => (
                <div key={i} className="bg-yellow-50 dark:bg-yellow-900 p-3 rounded mb-2">
                  <p className="text-sm dark:text-yellow-200"><strong>Antes:</strong> {item.old_text}</p>
                  <p className="text-sm dark:text-yellow-200"><strong>Ahora:</strong> {item.new_text}</p>
                  <span className="text-xs text-yellow-600 dark:text-yellow-400">{item.description}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}