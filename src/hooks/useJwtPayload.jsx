import { useMemo } from 'react'
import { getToken } from '../services/auth'

export function useJwtPayload() {
  return useMemo(() => {
    const token = getToken()
    if (!token) return null
    try {
      const payload = JSON.parse(atob(token.split('.')[1]))
      return payload
    } catch {
      return null
    }
  }, [])
}