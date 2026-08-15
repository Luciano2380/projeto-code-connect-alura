import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { LoginPage } from './LoginPage'
import * as authService from '../../../services/authService'
import { getToken, clearToken } from '../../../services/tokenStorage'

vi.mock('../../../services/authService')

function renderLoginPage() {
  return render(
    <MemoryRouter>
      <LoginPage />
    </MemoryRouter>
  )
}

describe('LoginPage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    clearToken()
  })

  it('renders the login heading', () => {
    renderLoginPage()
    expect(screen.getByRole('heading', { name: 'Login' })).toBeInTheDocument()
  })

  it('renders email and password fields', () => {
    renderLoginPage()
    expect(screen.getByLabelText('Email ou usuário')).toBeInTheDocument()
    expect(screen.getByLabelText('Senha')).toBeInTheDocument()
  })

  it('renders the remember me checkbox', () => {
    renderLoginPage()
    expect(screen.getByLabelText('Lembrar-me')).toBeInTheDocument()
  })

  it('renders the signup footer link', () => {
    renderLoginPage()
    expect(screen.getByRole('link', { name: /crie seu cadastro/i })).toBeInTheDocument()
  })

  it('updates the controlled fields as the user types', async () => {
    const user = userEvent.setup()
    renderLoginPage()

    const emailInput = screen.getByLabelText('Email ou usuário')
    await user.type(emailInput, 'ada@example.com')

    expect(emailInput).toHaveValue('ada@example.com')
  })

  it('logs in and stores the token on success', async () => {
    vi.mocked(authService.login).mockResolvedValue({ access_token: 'signed-jwt' })
    const user = userEvent.setup()
    renderLoginPage()

    await user.type(screen.getByLabelText('Email ou usuário'), 'ada@example.com')
    await user.type(screen.getByLabelText('Senha'), 'senha123')
    await user.click(screen.getByRole('button', { name: /login/i }))

    await waitFor(() => {
      expect(authService.login).toHaveBeenCalledWith({
        email: 'ada@example.com',
        password: 'senha123',
      })
    })
    expect(getToken()).toBe('signed-jwt')
  })

  it('shows an error message when the credentials are invalid', async () => {
    vi.mocked(authService.login).mockRejectedValue({
      isAxiosError: true,
      response: { status: 401 },
    })
    const user = userEvent.setup()
    renderLoginPage()

    await user.type(screen.getByLabelText('Email ou usuário'), 'ada@example.com')
    await user.type(screen.getByLabelText('Senha'), 'wrong-password')
    await user.click(screen.getByRole('button', { name: /login/i }))

    expect(await screen.findByRole('alert')).toHaveTextContent('Credenciais inválidas')
  })
})
