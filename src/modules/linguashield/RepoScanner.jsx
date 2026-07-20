import { useState } from 'react'
import { scanRepo } from '../services/api'
import toast from 'react-hot-toast'

const severityColors = {
  'CRÍTICA': 'bg-red-700 text-white',
  'ALTA': 'bg-red-500 text-white',
  'MEDIA': 'bg-yellow-500 text-black',
  'BAJA': 'bg-blue-300 text-black',
  'DESCONOCIDA': 'bg-gray-400 text-white',
}

const categoryLabels = {
  'secret_detection': '🔑 Secretos',
  'vulnerability': '🐛 Vulnerabilidades',
  'phishing_pattern': '🎣 Anti-Phishing',
  'license_compliance': '📜 Licencias',
  'sast': '🔍 SAST',
}

export default function RepoScanner() {
  const [repoUrl, setRepoUrl] = useState('')
  const [branch, setBranch] = useState('main')
  const [accessToken, setAccessToken] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleScan = async () => {
    if (!repoUrl.trim()) {
      toast.error('La URL del repositorio es obligatoria')
      return
    }
    setLoading(true)
    setResult(null)
    try {
      const data = await scanRepo(repoUrl, branch, accessToken || null)
      setResult(data)
      if (data.findings.length === 0) {
        toast.success('¡Sin hallazgos! Tu repositorio está limpio.')
      } else {
        toast(`Se encontraron ${data.findings.length} hallazgos`, { icon: '⚠️' })
      }
    } catch (err) {
      toast.error(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow space-y-6">
      <h2 className="text-xl font-bold dark:text-white">🛡️ Escanear repositorio (DevSec Pro)</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2">
          <label className="block text-sm font-medium dark:text-white mb-1">URL del repositorio</label>
          <input
            type="text"
            value={repoUrl}
            onChange={e => setRepoUrl(e.target.value)}
            placeholder="https://github.com/usuario/repo.git"
            className="w-full border rounded-lg px-4 py-2 dark:bg-gray-700 dark:text-white dark:border-gray-600"
          />
        </div>
        <div>
          <label className="block text-sm font-medium dark:text-white mb-1">Rama</label>
          <input
            type="text"
            value={branch}
            onChange={e => setBranch(e.target.value)}
            className="w-full border rounded-lg px-4 py-2 dark:bg-gray-700 dark:text-white dark:border-gray-600"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium dark:text-white mb-1">Token de acceso (opcional, para repos privados)</label>
        <input
          type="password"
          value={accessToken}
          onChange={e => setAccessToken(e.target.value)}
          placeholder="ghp_..."
          className="w-full border rounded-lg px-4 py-2 dark:bg-gray-700 dark:text-white dark:border-gray-600"
        />
      </div>

      <button
        onClick={handleScan}
        disabled={loading}
        className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 disabled:opacity-50 transition"
      >
        {loading ? '⏳ Escaneando...' : '🔍 Escanear repositorio'}
      </button>

      {result && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
            <SummaryCard label="Secretos" value={result.summary.secrets_found} color="red" />
            <SummaryCard label="Vuln. Altas" value={result.summary.vulnerabilities_high} color="orange" />
            <SummaryCard label="Phishing" value={result.summary.phishing_patterns} color="yellow" />
            <SummaryCard label="Licencias" value={result.summary.license_issues} color="blue" />
            <SummaryCard label="SAST" value={result.summary.sast_warnings} color="gray" />
          </div>

          {result.findings.length === 0 ? (
            <div className="text-center py-8 text-green-600 dark:text-green-400">
              ✅ No se encontraron problemas de seguridad.
            </div>
          ) : (
            <div className="space-y-2">
              {result.findings.map((finding, idx) => (
                <div
                  key={idx}
                  className="border dark:border-gray-700 rounded-lg p-4 flex items-start gap-3"
                >
                  <span className={`px-2 py-0.5 rounded text-xs font-bold mt-0.5 ${severityColors[finding.severity] || 'bg-gray-400 text-white'}`}>
                    {finding.severity}
                  </span>
                  <div className="flex-1">
                    <p className="text-sm dark:text-white">
                      <span className="font-medium">{categoryLabels[finding.category] || finding.category}:</span>{' '}
                      {finding.description}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      💡 {finding.recommendation}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

function SummaryCard({ label, value, color }) {
  const colors = {
    red: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
    orange: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
    yellow: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    blue: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
    gray: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200',
  }
  return (
    <div className={`rounded-lg p-3 ${colors[color] || colors.gray}`}>
      <span className="block text-2xl font-bold">{value}</span>
      <span className="text-xs">{label}</span>
    </div>
  )
}

const LAYERS = [
  { key: 'secrets', label: '🔑 Secretos' },
  { key: 'sca', label: '📦 Dependencias (SCA)' },
  { key: 'sast', label: '🔍 Código inseguro (SAST)' },
  { key: 'malware', label: '🎣 Anti-Malware/Phishing' },
  { key: 'hardening', label: '🔒 Hardening Git' },
];

const [selectedLayers, setSelectedLayers] = useState(new Set(LAYERS.map(l => l.key)));

// Dentro del JSX, antes del botón:
<div className="flex flex-wrap gap-2">
  {LAYERS.map(layer => (
    <label key={layer.key} className="flex items-center gap-1 text-sm">
      <input
        type="checkbox"
        checked={selectedLayers.has(layer.key)}
        onChange={(e) => {
          const newSet = new Set(selectedLayers);
          e.target.checked ? newSet.add(layer.key) : newSet.delete(layer.key);
          setSelectedLayers(newSet);
        }}
      />
      {layer.label}
    </label>
  ))}
</div>

// Modificar handleScan para enviar layers como array:
const data = await scanRepo(repoUrl, branch, accessToken || null, Array.from(selectedLayers));