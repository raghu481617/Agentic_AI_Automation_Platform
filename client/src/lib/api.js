import axios from 'axios'
import { useAuthStore } from '../state/useAuthStore'

const api = axios.create({ baseURL: process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:4000' })

// attach token from localStorage on each request
api.interceptors.request.use((cfg) => {
  if (typeof window !== 'undefined') {
    const token = useAuthStore.getState().token || localStorage.getItem('af_token')
    if (token) cfg.headers = { ...(cfg.headers || {}), Authorization: `Bearer ${token}` }
  }
  return cfg
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (typeof window !== 'undefined' && error?.response?.status === 401) {
      useAuthStore.getState().clearAuth()
      if (window.location.pathname !== '/login') {
        window.location.href = '/login'
      }
    }
    return Promise.reject(error)
  }
)

export default api
