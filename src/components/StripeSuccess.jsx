import { useEffect } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'

export default function StripeSuccess() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()

  useEffect(() => {
    const sessionId = searchParams.get('session_id')
    if (sessionId) {
      // Opcional: verificar la sesión en el backend
      // fetchWithAuth(`/api/v1/stripe/session/${sessionId}`)
      setTimeout(() => navigate('/app'), 3000)
    } else {
      navigate('/app')
    }
  }, [searchParams, navigate])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
      <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow text-center">
        <h1 className="text-2xl font-bold mb-4 dark:text-white">✅ ¡Pago confirmado!</h1>
        <p className="text-gray-500 dark:text-gray-400">
          Tu suscripción se ha activado. Redirigiendo al panel...
        </p>
      </div>
    </div>
  )
}