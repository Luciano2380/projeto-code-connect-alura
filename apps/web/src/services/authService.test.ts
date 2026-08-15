import { describe, it, expect, vi } from 'vitest'
import { http } from './http'
import { getCurrentUser, login, signup } from './authService'

vi.mock('./http', () => ({
  http: {
    post: vi.fn(),
    get: vi.fn(),
  },
}))

describe('authService', () => {
  it('login posts to /auth/login with the payload', async () => {
    vi.mocked(http.post).mockResolvedValue({ data: { access_token: 'signed-jwt' } })

    const result = await login({ email: 'ada@example.com', password: 'senha123' })

    expect(http.post).toHaveBeenCalledWith('/auth/login', {
      email: 'ada@example.com',
      password: 'senha123',
    })
    expect(result).toEqual({ access_token: 'signed-jwt' })
  })

  it('signup posts to /users with the payload', async () => {
    const user = {
      id: 'user-id',
      name: 'Ada Lovelace',
      email: 'ada@example.com',
      createdAt: '2026-01-01T00:00:00.000Z',
    }
    vi.mocked(http.post).mockResolvedValue({ data: user })

    const result = await signup({
      name: 'Ada Lovelace',
      email: 'ada@example.com',
      password: 'senha123',
    })

    expect(http.post).toHaveBeenCalledWith('/users', {
      name: 'Ada Lovelace',
      email: 'ada@example.com',
      password: 'senha123',
    })
    expect(result).toEqual(user)
  })

  it('getCurrentUser sends the bearer token', async () => {
    const user = {
      id: 'user-id',
      name: 'Ada Lovelace',
      email: 'ada@example.com',
      createdAt: '2026-01-01T00:00:00.000Z',
    }
    vi.mocked(http.get).mockResolvedValue({ data: user })

    const result = await getCurrentUser('signed-jwt')

    expect(http.get).toHaveBeenCalledWith('/users/me', {
      headers: { Authorization: 'Bearer signed-jwt' },
    })
    expect(result).toEqual(user)
  })
})
