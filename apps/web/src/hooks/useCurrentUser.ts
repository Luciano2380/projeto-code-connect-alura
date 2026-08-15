import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getCurrentUser } from '../services/authService'
import type { UserResponse } from '../services/auth.types'
import { clearToken, getToken } from '../services/tokenStorage'

interface UseCurrentUserResult {
  user: UserResponse | null
  isLoggedIn: boolean
  isLoading: boolean
  logout: () => void
}

/**
 * Igual a `useAuth`, mas nunca redireciona — usado em páginas públicas (feed, detalhes de
 * post) onde é preciso saber "há um usuário logado?" sem forçar login.
 */
export function useCurrentUser(): UseCurrentUserResult {
  const navigate = useNavigate()
  const [user, setUser] = useState<UserResponse | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const token = getToken()
    if (!token) {
      setIsLoading(false)
      return
    }

    getCurrentUser(token)
      .then(setUser)
      .catch(() => clearToken())
      .finally(() => setIsLoading(false))
  }, [])

  function logout() {
    clearToken()
    setUser(null)
    navigate('/login', { replace: true })
  }

  return { user, isLoggedIn: user !== null, isLoading, logout }
}
