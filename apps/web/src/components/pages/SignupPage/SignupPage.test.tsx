import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { SignupPage } from './SignupPage'
import * as authService from '../../../services/authService'
import { getToken, clearToken } from '../../../services/tokenStorage'

vi.mock('../../../services/authService')

function renderSignupPage() {
  return render(
    <MemoryRouter>
      <SignupPage />
    </MemoryRouter>
  )
}

describe('SignupPage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    clearToken()
  })

  it('renders the signup heading', () => {
    renderSignupPage()
    expect(screen.getByRole('heading', { name: 'Cadastro' })).toBeInTheDocument()
  })

  it('renders name, email and password fields', () => {
    renderSignupPage()
    expect(screen.getByLabelText('Nome')).toBeInTheDocument()
    expect(screen.getByLabelText('Email')).toBeInTheDocument()
    expect(screen.getByLabelText('Senha')).toBeInTheDocument()
  })

  it('renders the remember me checkbox', () => {
    renderSignupPage()
    expect(screen.getByLabelText('Lembrar-me')).toBeInTheDocument()
  })

  it('does not render the forgot password link', () => {
    renderSignupPage()
    expect(screen.queryByText('Esqueci a senha')).not.toBeInTheDocument()
  })

  it('renders the login footer link', () => {
    renderSignupPage()
    expect(screen.getByRole('link', { name: /faça seu login/i })).toHaveAttribute('href', '/login')
  })

  it('signs up, auto-logs in and stores the token on success', async () => {
    vi.mocked(authService.signup).mockResolvedValue({
      id: 'user-id',
      name: 'Ada Lovelace',
      email: 'ada@example.com',
      createdAt: '2026-01-01T00:00:00.000Z',
    })
    vi.mocked(authService.login).mockResolvedValue({ access_token: 'signed-jwt' })
    const user = userEvent.setup()
    renderSignupPage()

    await user.type(screen.getByLabelText('Nome'), 'Ada Lovelace')
    await user.type(screen.getByLabelText('Email'), 'ada@example.com')
    await user.type(screen.getByLabelText('Senha'), 'senha123')
    await user.click(screen.getByRole('button', { name: /cadastrar/i }))

    await waitFor(() => {
      expect(authService.signup).toHaveBeenCalledWith({
        name: 'Ada Lovelace',
        email: 'ada@example.com',
        password: 'senha123',
      })
    })
    expect(authService.login).toHaveBeenCalledWith({
      email: 'ada@example.com',
      password: 'senha123',
    })
    expect(getToken()).toBe('signed-jwt')
  })

  it('shows an error message when the e-mail is already registered', async () => {
    vi.mocked(authService.signup).mockRejectedValue({
      isAxiosError: true,
      response: { status: 409 },
    })
    const user = userEvent.setup()
    renderSignupPage()

    await user.type(screen.getByLabelText('Nome'), 'Ada Lovelace')
    await user.type(screen.getByLabelText('Email'), 'ada@example.com')
    await user.type(screen.getByLabelText('Senha'), 'senha123')
    await user.click(screen.getByRole('button', { name: /cadastrar/i }))

    expect(await screen.findByRole('alert')).toHaveTextContent('E-mail já cadastrado')
  })
})
