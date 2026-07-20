import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import toast from 'react-hot-toast'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
  LineChart, Line
} from 'recharts'

const SEVERITY_COLORS = {
  alta: '#ef4444',
  media: '#eab308',
  baja: '#22c55e',
  crítica: '#991b1b',
  desconocida: '#9ca3af',
}

const CARD_COLORS = {
  blue: 'bg-blue-50 border-blue-200 text-blue-800 dark:bg-blue-900/30 dark:border-blue-800 dark:text-blue-200',
  green: 'bg-green-50 border-green-200 text-green-800 dark:bg-green-900/30 dark:border-green-800 dark:text-green-200',
  red: 'bg-red-50 border-red-200 text-red-800 dark:bg-red-900/30 dark:border-red-800 dark:text-red-200',
  yellow: 'bg-yellow-50 border-yellow-200 text-yellow-800 dark:bg-yellow-900/30 dark:border-yellow-800 dark:text-yellow-200',
}

export default function StatsDashboard() {
  const { t } = useTranslation()
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  const fetchStats = async () => {
    setLoading(true)
    try {
      const token = localStorage.getItem('token')
      const res = await fetch('/api/v1/stats', {
        headers: { Authorization: `Bearer ${token}` }
      })
      if (res.ok) {
        setStats(await res.json())
      } else {
        toast.error('No se pudieron cargar las métricas')
      }
    } catch (err) {
      toast.error('Error de conexión')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchStats() }, [])

  if (loading) return <div className="py-12 text-center text-gray-500">Cargando métricas...</div>
  if (!stats) return <div className="py-12 text-center text-gray-500">No hay datos disponibles.</div>

  const {
    total_documents,
    total_analyzed,
    by_status,
    risks_by_severity,
    top_clauses,
    health_score,
    recent_activity,
  } = stats

  // Preparar datos para gráficos
  const severityData = Object.entries(risks_by_severity || {}).map(([name, value]) => ({
    name,
    value,
    fill: SEVERITY_COLORS[name] || '#9ca3af',
  }))

  const clausesData = Object.entries(top_clauses || {}).map(([name, count]) => ({ name, count }))

  const activityData = (recent_activity || []).map(day => ({
    ...day,
    date: day.date.slice(5), // mostrar solo MM-DD
  }))

  // Colores para gráfico de pastel
  const PIE_COLORS = ['#3b82f6', '#22c55e', '#ef4444', '#eab308', '#8b5cf6', '#f97316']

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold dark:text-white">📊 Panel de Control</h2>

      {/* Tarjetas de métricas principales */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <MetricCard label="Documentos totales" value={total_documents} color="blue" />
        <MetricCard label="Analizados" value={total_analyzed || 0} color="green" />
        <MetricCard label="Fallidos" value={by_status?.failed || 0} color="red" />
        <MetricCard
          label="Salud general"
          value={`${health_score}%`}
          color={health_score > 70 ? 'green' : health_score > 40 ? 'yellow' : 'red'}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Gráfico de barras: Riesgos por severidad */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow">
          <h3 className="text-lg font-semibold mb-4 dark:text-white">Riesgos por severidad</h3>
          {severityData.length === 0 ? (
            <p className="text-gray-400 text-sm">Aún no hay datos de análisis.</p>
          ) : (
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={severityData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="value" name="Cantidad">
                  {severityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Gráfico de pastel: Tipos de riesgo más frecuentes */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow">
          <h3 className="text-lg font-semibold mb-4 dark:text-white">Distribución de riesgos</h3>
          {severityData.length === 0 ? (
            <p className="text-gray-400 text-sm">Sin datos suficientes.</p>
          ) : (
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={severityData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {severityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={36} />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* Cláusulas más riesgosas (gráfico de barras horizontal) */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow">
        <h3 className="text-lg font-semibold mb-4 dark:text-white">Cláusulas más detectadas</h3>
        {clausesData.length === 0 ? (
          <p className="text-gray-400 text-sm">Sin datos suficientes.</p>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              data={clausesData}
              layout="vertical"
              margin={{ left: 20, right: 20 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" tick={{ fontSize: 12 }} />
              <YAxis dataKey="name" type="category" tick={{ fontSize: 12 }} width={150} />
              <Tooltip />
              <Bar dataKey="count" fill="#3b82f6" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Actividad reciente (gráfico de líneas) */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow">
        <h3 className="text-lg font-semibold mb-4 dark:text-white">Actividad reciente (7 días)</h3>
        {activityData.length > 0 ? (
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={activityData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Line type="monotone" dataKey="count" stroke="#8b5cf6" strokeWidth={2} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <p className="text-gray-400 text-sm">No hay actividad en la última semana.</p>
        )}
      </div>
    </div>
  )
}

function MetricCard({ label, value, color }) {
  const colorClass = CARD_COLORS[color] || CARD_COLORS.blue
  return (
    <div className={`rounded-xl p-4 border ${colorClass}`}>
      <p className="text-sm opacity-80">{label}</p>
      <p className="text-3xl font-bold mt-1">{value}</p>
    </div>
  )
}