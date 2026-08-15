import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { HomePage } from './HomePage'
import * as useAuthModule from '../../../hooks/useAuth'

vi.mock('../../../hooks/useAuth')

describe('HomePage', () => {
  it('shows a loading state while the user is being fetched', () => {
    vi.mocked(useAuthModule.useAuth).mockReturnValue({
      user: null,
      isLoading: true,
      logout: vi.fn(),
    })

    render(<HomePage />)
    expect(screen.getByText(/carregando/i)).toBeInTheDocument()
  })

  it('renders the welcome message with the user name', () => {
    vi.mocked(useAuthModule.useAuth).mockReturnValue({
      user: {
        id: 'user-id',
        name: 'Ada Lovelace',
        email: 'ada@example.com',
        createdAt: '2026-01-01T00:00:00.000Z',
      },
      isLoading: false,
      logout: vi.fn(),
    })

    render(<HomePage />)
    expect(screen.getByText(/bem-vindo\(a\), ada lovelace!/i)).toBeInTheDocument()
  })

  it('calls logout when the "Sair" button is clicked', async () => {
    const logout = vi.fn()
    vi.mocked(useAuthModule.useAuth).mockReturnValue({
      user: {
        id: 'user-id',
        name: 'Ada Lovelace',
        email: 'ada@example.com',
        createdAt: '2026-01-01T00:00:00.000Z',
      },
      isLoading: false,
      logout,
    })

    const user = userEvent.setup()
    render(<HomePage />)
    await user.click(screen.getByRole('button', { name: /sair/i }))

    expect(logout).toHaveBeenCalled()
  })
})
