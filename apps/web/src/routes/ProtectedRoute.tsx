import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { hasToken } from '../services/tokenStorage'

interface ProtectedRouteProps {
  children: ReactNode
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  if (!hasToken()) {
    return <Navigate to="/login" replace />
  }

  return <>{children}</>
}

export default ProtectedRoute
