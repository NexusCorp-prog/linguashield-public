const API_BASE = '/api/v1'

// Obtener token de acceso del localStorage
export function getToken() {
  return localStorage.getItem('access_token')
}

// Guardar tokens
export function setTokens(accessToken, refreshToken) {
  localStorage.setItem('access_token', accessToken)
  localStorage.setItem('refresh_token', refreshToken)
}

// Cerrar sesión
export function logout() {
  localStorage.removeItem('access_token')
  localStorage.removeItem('refresh_token')
  window.location.href = '/login'
}

// Iniciar sesión con licencia
export async function login(licenseData) {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ license_data: licenseData }),
  })
  if (!res.ok) throw new Error('Licencia inválida')
  const data = await res.json()
  setTokens(data.access_token, data.refresh_token)
  return data
}

// Refrescar token automáticamente
export async function refreshAccessToken() {
  const refresh = localStorage.getItem('refresh_token')
  if (!refresh) return null
  try {
    const res = await fetch(`${API_BASE}/auth/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refresh_token: refresh }),
    })
    if (!res.ok) throw new Error('No se pudo refrescar')
    const data = await res.json()
    localStorage.setItem('access_token', data.access_token)
    return data.access_token
  } catch {
    logout()
    return null
  }
}

// Fetch con autenticación automática y refresco de token
export async function fetchWithAuth(url, options = {}) {
  let token = getToken()
  if (!token) throw new Error('No autenticado')

  const headers = {
    ...options.headers,
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json',
  }

  let res = await fetch(url, { ...options, headers })

  if (res.status === 401) {
    const newToken = await refreshAccessToken()
    if (newToken) {
      headers['Authorization'] = `Bearer ${newToken}`
      res = await fetch(url, { ...options, headers })
    } else {
      logout()
    }
  }

  return res
}