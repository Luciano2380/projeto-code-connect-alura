import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import * as useCurrentUserModule from '../../../hooks/useCurrentUser'

vi.mock('../../../hooks/useCurrentUser')

function mockUser(isLoggedIn: boolean, logout = vi.fn()) {
  vi.mocked(useCurrentUserModule.useCurrentUser).mockReturnValue({
    user: isLoggedIn
      ? { id: 'u1', name: 'Ada Lovelace', email: 'ada@example.com', createdAt: '2026-01-01' }
      : null,
    isLoggedIn,
    isLoading: false,
    logout,
  })
}

describe('Sidebar', () => {
  it('shows "Entrar" when the user is not logged in', () => {
    mockUser(false)
    render(
      <MemoryRouter>
        <Sidebar />
      </MemoryRouter>,
    )
    expect(screen.getByRole('link', { name: /entrar/i })).toHaveAttribute('href', '/login')
    expect(screen.queryByRole('button', { name: /sair/i })).not.toBeInTheDocument()
  })

  it('shows "Sair" and calls logout when the user is logged in', async () => {
    const logout = vi.fn()
    mockUser(true, logout)
    const user = userEvent.setup()
    render(
      <MemoryRouter>
        <Sidebar />
      </MemoryRouter>,
    )

    const signOutButton = screen.getByRole('button', { name: /sair/i })
    await user.click(signOutButton)
    expect(logout).toHaveBeenCalledOnce()
  })

  it('renders Perfil and Sobre nós as non-navigable placeholders', () => {
    mockUser(false)
    render(
      <MemoryRouter>
        <Sidebar />
      </MemoryRouter>,
    )
    expect(screen.queryByRole('link', { name: /perfil/i })).not.toBeInTheDocument()
    expect(screen.queryByRole('link', { name: /sobre nós/i })).not.toBeInTheDocument()
  })

  it('links "Publicar" to the create-post route', () => {
    mockUser(false)
    render(
      <MemoryRouter>
        <Sidebar />
      </MemoryRouter>,
    )
    expect(screen.getByRole('link', { name: 'Publicar' })).toHaveAttribute('href', '/posts/novo')
  })
})
