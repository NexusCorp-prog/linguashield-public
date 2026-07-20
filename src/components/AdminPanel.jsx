import { useEffect, useState } from 'react'
import { getLicenseStatus, getMyStats } from '../services/api'
import { useJwtPayload } from '../hooks/useJwtPayload'

export default function AdminPanel() {
  const [license, setLicense] = useState(null)
  const [stats, setStats] = useState(null)
  const payload = useJwtPayload()

  useEffect(() => {
    getLicenseStatus().then(setLicense)
    getMyStats().then(setStats)
  }, [])

  const handleManageSubscription = () => {
    // Llamar al endpoint del portal de Stripe y redirigir
    import('../services/api').then(({ createPortalSession }) => {
      createPortalSession().then(({ url }) => {
        window.location.href = url
      })
    })
  }

  return (
    <div className="space-y-6 p-6">
      <h2 className="text-2xl font-bold dark:text-white">Administración</h2>

      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
        <h3 className="text-lg font-semibold mb-2">Estado de la licencia</h3>
        <p className={license?.status === 'active' ? 'text-green-600' : 'text-red-600'}>
          {license?.status === 'active' ? '✅ Activa' : '⚠️ Degradada'}
        </p>
        {payload && (
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Plan: {payload.plan}
          </p>
        )}
        <button
          onClick={handleManageSubscription}
          className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Gestionar suscripción
        </button>
      </div>

      {stats && (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
          <h3 className="text-lg font-semibold mb-2">Estadísticas</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-500">Análisis este mes</p>
              <p className="text-2xl font-bold">{stats.analyses_this_month}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Scripts generados</p>
              <p className="text-2xl font-bold">{stats.scripts_generated}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}