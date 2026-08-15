import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { ProtectedRoute } from './ProtectedRoute'
import { clearToken, setToken } from '../services/tokenStorage'

function renderProtectedRoute() {
  return render(
    <MemoryRouter initialEntries={['/home']}>
      <Routes>
        <Route path="/login" element={<p>Login page</p>} />
        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <p>Home page</p>
            </ProtectedRoute>
          }
        />
      </Routes>
    </MemoryRouter>
  )
}

describe('ProtectedRoute', () => {
  beforeEach(() => {
    clearToken()
  })

  it('renders the children when a token exists', () => {
    setToken('signed-jwt')
    renderProtectedRoute()
    expect(screen.getByText('Home page')).toBeInTheDocument()
  })

  it('redirects to /login when there is no token', () => {
    renderProtectedRoute()
    expect(screen.getByText('Login page')).toBeInTheDocument()
    expect(screen.queryByText('Home page')).not.toBeInTheDocument()
  })
})
