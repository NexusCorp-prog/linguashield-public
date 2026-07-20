export default function ProgressBar({ progress, status }) {
  if (!status || status === 'idle') return null

  const stageLabels = {
    streaming: 'Analizando documento...',
    completed: 'Análisis completado',
    error: 'Error en el análisis'
  }

  return (
    <div className="w-full space-y-2">
      <div className="flex justify-between text-sm text-gray-500 dark:text-gray-400">
        <span>{stageLabels[status] || 'Procesando...'}</span>
        <span>{Math.min(progress, 100)}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-3 dark:bg-gray-700 overflow-hidden">
        <div
          className={`h-3 rounded-full transition-all duration-700 ease-out ${
            status === 'error' ? 'bg-red-500' 
            : status === 'completed' ? 'bg-green-500' 
            : 'bg-gradient-to-r from-blue-500 to-purple-500 animate-pulse'
          }`}
          style={{ width: `${Math.min(progress, 100)}%` }}
        />
      </div>
    </div>
  )
}