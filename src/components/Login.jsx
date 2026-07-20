import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { login } from '../services/auth'

export default function Login() {
  const [license, setLicense] = useState('')
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const licData = JSON.parse(license)
      await login(licData)
      navigate('/app')
    } catch (err) {
      setError('Licencia inválida. Revise el formato JSON.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
      <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg max-w-md w-full">
        <h1 className="text-2xl font-bold mb-2 dark:text-white">🛡️ LinguaShield</h1>
        <p className="text-gray-500 dark:text-gray-400 mb-6">Introduce tu licencia para continuar</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <textarea
            value={license}
            onChange={(e) => setLicense(e.target.value)}
            placeholder='{"data": {...}, "signature": "..."}'
            rows={6}
            className="w-full border rounded-lg px-4 py-3 text-sm font-mono dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          />
          {error && <p className="text-red-600 text-sm">❌ {error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50 transition"
          >
            {loading ? 'Validando...' : 'Iniciar sesión'}
          </button>
        </form>
      </div>
    </div>
  )
}