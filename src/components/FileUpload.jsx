import { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { useTranslation } from 'react-i18next'
import { uploadDocument } from '../services/api'
import toast from 'react-hot-toast'

export default function FileUpload({ onUploadSuccess }) {
  const { t } = useTranslation()
  const [loading, setLoading] = useState(false)

  const onDrop = useCallback(async (acceptedFiles) => {
    if (acceptedFiles.length === 0) return
    setLoading(true)
    try {
      const result = await uploadDocument(acceptedFiles[0])
      toast.success(t('upload.success'))
      onUploadSuccess?.(result)
    } catch (err) {
      toast.error(err.message || t('upload.error'))
    } finally {
      setLoading(false)
    }
  }, [t, onUploadSuccess])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'image/png': ['.png'],
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/tiff': ['.tiff', '.tif'],
    },
    maxFiles: 1,
  })

  return (
    <div
      {...getRootProps()}
      className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition
        ${isDragActive ? 'border-blue-500 bg-blue-50 dark:bg-blue-900' : 'border-gray-300 dark:border-gray-600 hover:border-blue-400 dark:hover:border-blue-500'}
        dark:bg-gray-800`}
    >
      <input {...getInputProps()} />
      {loading ? (
        <p className="text-gray-500 dark:text-gray-400">⏳ Subiendo...</p>
      ) : (
        <>
          <p className="text-4xl mb-2">📄</p>
          <p className="font-medium dark:text-white">{t('upload.drag')}</p>
          <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">{t('upload.formats')}</p>
        </>
      )}
    </div>
  )
}