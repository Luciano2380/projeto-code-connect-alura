import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getCurrentUser } from '../services/authService'
import type { UserResponse } from '../services/auth.types'
import { clearToken, getToken } from '../services/tokenStorage'

interface UseAuthResult {
  user: UserResponse | null
  isLoading: boolean
  logout: () => void
}

export function useAuth(): UseAuthResult {
  const navigate = useNavigate()
  const [user, setUser] = useState<UserResponse | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const token = getToken()
    if (!token) {
      navigate('/login', { replace: true })
      return
    }

    getCurrentUser(token)
      .then(setUser)
      .catch(() => {
        clearToken()
        navigate('/login', { replace: true })
      })
      .finally(() => setIsLoading(false))
  }, [navigate])

  function logout() {
    clearToken()
    navigate('/login', { replace: true })
  }

  return { user, isLoading, logout }
}
