import axios from 'axios'
import { getToken } from './tokenStorage'

const baseURL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3000'

export const http = axios.create({ baseURL })

http.interceptors.request.use((config) => {
  const token = getToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})
