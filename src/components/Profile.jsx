import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { useTranslation } from 'react-i18next'
import toast from 'react-hot-toast'

export default function Profile() {
  const { t } = useTranslation()
  const { user } = useApp()
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChangePassword = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const token = localStorage.getItem('token')
      const res = await fetch('/api/v1/change-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ current_password: currentPassword, new_password: newPassword }),
      })
      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.detail)
      }
      toast.success('Contraseña actualizada')
      setCurrentPassword('')
      setNewPassword('')
    } catch (err) {
      toast.error(err.message)
    } finally {
      setLoading(false)
    }
  }


const [emailAlerts, setEmailAlerts] = useState(user?.email_alerts ?? true)
const [savingAlerts, setSavingAlerts] = useState(false)

const handleToggleAlerts = async () => {
  setSavingAlerts(true)
  try {
    const token = localStorage.getItem('token')
    const res = await fetch('/api/v1/me/email-alerts', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ email_alerts: !emailAlerts }),
    })
    if (res.ok) {
      setEmailAlerts(!emailAlerts)
      toast.success('Preferencia actualizada')
    }
  } catch (err) {
    toast.error('Error al actualizar')
  } finally {
    setSavingAlerts(false)
  }
  }
  if (!user) return null

  return (
    <><div className="max-w-xl mx-auto space-y-8">
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow">
        <h2 className="text-xl font-bold mb-4 dark:text-white">Perfil</h2>
        <div className="space-y-2 text-sm dark:text-gray-300">
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Plan:</strong> {user.plan}</p>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow">
        <h3 className="text-lg font-semibold mb-4 dark:text-white">Cambiar contraseña</h3>
        <form onSubmit={handleChangePassword} className="space-y-4">
          <input
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            placeholder="Contraseña actual"
            required
            className="w-full px-4 py-2 border rounded-lg dark:bg-gray-700 dark:text-white dark:border-gray-600" />
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="Nueva contraseña"
            required
            minLength={6}
            className="w-full px-4 py-2 border rounded-lg dark:bg-gray-700 dark:text-white dark:border-gray-600" />
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? 'Actualizando...' : 'Actualizar contraseña'}
          </button>
        </form>
      </div>
    </div><div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow">
        <h3 className="text-lg font-semibold mb-4 dark:text-white">Notificaciones</h3>
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={emailAlerts}
            onChange={handleToggleAlerts}
            disabled={savingAlerts}
            className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500" />
          <span className="text-sm dark:text-gray-300">
            {emailAlerts ? 'Recibir alertas por email al completar análisis' : 'Alertas por email desactivadas'}
          </span>
        </label>
      </div></>  
  )
}