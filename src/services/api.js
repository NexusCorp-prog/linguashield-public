import { fetchWithAuth } from './auth'

const API_BASE = '/api/v1'

// ── Autenticación (login/register) ──────────────
export async function loginUser(email, password) {
  const formData = new URLSearchParams()
  formData.append('username', email)
  formData.append('password', password)
  const res = await fetch(`${API_BASE}/login`, {
    method: 'POST',
    body: formData,
  })
  if (!res.ok) {
    const err = await res.json()
    throw new Error(err.detail || 'Credenciales incorrectas')
  }
  return res.json()
}

export async function registerUser(email, password) {
  const res = await fetch(`${API_BASE}/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  })
  if (!res.ok) {
    const err = await res.json()
    throw new Error(err.detail || 'Error al registrar')
  }
  return res.json()
}

// ── Documentos ──────────────────────────────────
export async function uploadDocument(file) {
  const token = localStorage.getItem('access_token') || localStorage.getItem('token')
  const formData = new FormData()
  formData.append('file', file)
  const res = await fetch(`${API_BASE}/upload`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: formData,
  })
  if (!res.ok) {
    const err = await res.json()
    throw new Error(err.detail || 'Error al subir el documento')
  }
  return res.json()
}

export async function listDocuments() {
  const res = await fetchWithAuth(`${API_BASE}/documents`)
  if (!res.ok) throw new Error('Error al listar documentos')
  return res.json()
}

export async function deleteDocument(documentId) {
  const res = await fetchWithAuth(`${API_BASE}/documents/${documentId}`, { method: 'DELETE' })
  if (!res.ok) throw new Error('Error al eliminar el documento')
  return res.json()
}

// ── Análisis ────────────────────────────────────
export async function analyzeDocuments(documentIds, language = 'es', type = 'standard') {
  const res = await fetchWithAuth(`${API_BASE}/analyze`, {
    method: 'POST',
    body: JSON.stringify({
      document_ids: documentIds,
      output_language: language,
      analysis_type: type,
    }),
  })
  return res.json()
}

export async function cancelAnalysis(taskId) {
  const res = await fetchWithAuth(`${API_BASE}/analyze/${taskId}`, { method: 'DELETE' })
  return res.json()
}

export async function getAnalysisHistory(page = 1, size = 20, status = null) {
  let url = `${API_BASE}/analyze/history?page=${page}&size=${size}`
  if (status) url += `&status=${status}`
  const res = await fetchWithAuth(url)
  return res.json()
}

export async function analyzeStream(documentId, outputLanguage, analysisType, onProgress, onComplete, onError) {
  const token = localStorage.getItem('access_token') || localStorage.getItem('token')
  const res = await fetch(`${API_BASE}/analyze/stream`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      document_ids: [documentId],
      output_language: outputLanguage,
      analysis_type: analysisType,
    }),
  })
  const reader = res.body.getReader()
  const decoder = new TextDecoder()
  let buffer = ''
  function read() {
    reader.read().then(({ done, value }) => {
      if (done) return
      buffer += decoder.decode(value, { stream: true })
      const lines = buffer.split('\n')
      buffer = lines.pop() || ''
      for (const line of lines) {
        if (line.startsWith('data: ')) {
          try {
            const data = JSON.parse(line.slice(6))
            if (data.status === 'streaming') onProgress(data.token)
            else if (data.status === 'completed') onComplete(data.result)
            else if (data.status === 'error') onError(data.message)
          } catch (e) { /* ignorar JSON mal formado */ }
        }
      }
      read()
    }).catch(err => onError(err.message))
  }
  read()
}

// ── Scripts ─────────────────────────────────────
export async function generateScript(userRequest, language = 'es') {
  const res = await fetchWithAuth(`${API_BASE}/generate-script`, {
    method: 'POST',
    body: JSON.stringify({ user_request: userRequest, language }),
  })
  return res.json()
}

// ── Soporte ─────────────────────────────────────
export async function createSupportTicket(ticketText, language = 'es') {
  const res = await fetchWithAuth(`${API_BASE}/support/ticket`, {
    method: 'POST',
    body: JSON.stringify({ ticket_text: ticketText, language }),
  })
  return res.json()
}

// ── Licencias ───────────────────────────────────
export async function getLicenseStatus() {
  const res = await fetchWithAuth(`${API_BASE}/licensing/status`)
  return res.json()
}

export async function validateLicense(licenseData) {
  const res = await fetch(`${API_BASE}/licensing/validate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ license_data: licenseData }),
  })
  return res.json()
}

// ── Admin / Métricas ────────────────────────────
export async function getMyStats() {
  const res = await fetchWithAuth(`${API_BASE}/admin/stats`)
  return res.json()
}

export async function getGlobalMetrics() {
  const res = await fetchWithAuth(`${API_BASE}/admin/metrics`)
  return res.json()
}

// ── Stripe ──────────────────────────────────────
export async function createPortalSession() {
  const res = await fetchWithAuth(`${API_BASE}/stripe/create-portal-session`, { method: 'POST' })
  return res.json()
}

export async function createCheckoutSession(plan) {
  const res = await fetchWithAuth(`${API_BASE}/stripe/create-checkout-session`, {
    method: 'POST',
    body: JSON.stringify({ plan }),
  })
  return res.json()
}

// ── Comparación / Scanner ────────────────────────
export async function compareDocuments(oldDocumentId, newDocumentId, outputLanguage = 'es') {
  const res = await fetchWithAuth(`${API_BASE}/compare`, {
    method: 'POST',
    body: JSON.stringify({
      old_document_id: oldDocumentId,
      new_document_id: newDocumentId,
      output_language: outputLanguage,
    }),
  })
  if (!res.ok) throw new Error('Error al comparar documentos')
  return res.json()
}

export async function scanRepo(repoUrl, branch = 'main', accessToken = null, layers = null) {
  const body = { repo_url: repoUrl, branch, access_token: accessToken || null }
  if (layers) body.layers = layers
  const res = await fetchWithAuth(`${API_BASE}/scan-repo`, {
    method: 'POST',
    body: JSON.stringify(body),
  })
  if (!res.ok) throw new Error('Error al escanear repositorio')
  return res.json()
}