import { describe, it, expect, vi, beforeEach } from 'vitest'
import { renderHook, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import type { ReactNode } from 'react'
import { useAuth } from './useAuth'
import * as authService from '../services/authService'
import { clearToken, getToken, setToken } from '../services/tokenStorage'

vi.mock('../services/authService')

function wrapper({ children }: { children: ReactNode }) {
  return <MemoryRouter>{children}</MemoryRouter>
}

describe('useAuth', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    clearToken()
  })

  it('loads the current user when a token exists', async () => {
    setToken('signed-jwt')
    vi.mocked(authService.getCurrentUser).mockResolvedValue({
      id: 'user-id',
      name: 'Ada Lovelace',
      email: 'ada@example.com',
      createdAt: '2026-01-01T00:00:00.000Z',
    })

    const { result } = renderHook(() => useAuth(), { wrapper })

    await waitFor(() => expect(result.current.isLoading).toBe(false))
    expect(result.current.user?.name).toBe('Ada Lovelace')
  })

  it('clears the token when the token is invalid', async () => {
    setToken('invalid-jwt')
    vi.mocked(authService.getCurrentUser).mockRejectedValue(new Error('Unauthorized'))

    const { result } = renderHook(() => useAuth(), { wrapper })

    await waitFor(() => expect(result.current.isLoading).toBe(false))
    expect(getToken()).toBeNull()
  })

  it('logout clears the token', async () => {
    setToken('signed-jwt')
    vi.mocked(authService.getCurrentUser).mockResolvedValue({
      id: 'user-id',
      name: 'Ada Lovelace',
      email: 'ada@example.com',
      createdAt: '2026-01-01T00:00:00.000Z',
    })

    const { result } = renderHook(() => useAuth(), { wrapper })
    await waitFor(() => expect(result.current.isLoading).toBe(false))

    result.current.logout()

    expect(getToken()).toBeNull()
  })
})
