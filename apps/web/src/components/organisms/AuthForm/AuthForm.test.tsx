import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { AuthForm } from './AuthForm'

const FIELDS = [
  { id: 'email', label: 'Email', inputProps: { type: 'text' } },
  { id: 'password', label: 'Senha', inputProps: { type: 'password' } },
]

describe('AuthForm', () => {
  it('renders title and subtitle', () => {
    render(
      <AuthForm
        title="Login"
        subtitle="Faça seu login"
        fields={FIELDS}
        onSubmit={vi.fn()}
      />
    )
    expect(screen.getByRole('heading', { name: 'Login' })).toBeInTheDocument()
    expect(screen.getByText('Faça seu login')).toBeInTheDocument()
  })

  it('renders all form fields', () => {
    render(<AuthForm title="Login" subtitle="" fields={FIELDS} onSubmit={vi.fn()} />)
    expect(screen.getByLabelText('Email')).toBeInTheDocument()
    expect(screen.getByLabelText('Senha')).toBeInTheDocument()
  })

  it('renders submit button', () => {
    render(<AuthForm title="Login" subtitle="" fields={FIELDS} onSubmit={vi.fn()} submitLabel="Entrar" />)
    expect(screen.getByRole('button', { name: /entrar/i })).toBeInTheDocument()
  })

  it('renders social login buttons', () => {
    render(<AuthForm title="Login" subtitle="" fields={FIELDS} onSubmit={vi.fn()} />)
    expect(screen.getByRole('button', { name: /entrar com github/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /entrar com gmail/i })).toBeInTheDocument()
  })

  it('hides the forgot password link when showForgotPassword is false', () => {
    render(
      <AuthForm
        title="Cadastro"
        subtitle=""
        fields={FIELDS}
        onSubmit={vi.fn()}
        showRememberMe
        showForgotPassword={false}
      />
    )
    expect(screen.getByLabelText('Lembrar-me')).toBeInTheDocument()
    expect(screen.queryByText('Esqueci a senha')).not.toBeInTheDocument()
  })

  it('renders the error message when provided', () => {
    render(
      <AuthForm
        title="Login"
        subtitle=""
        fields={FIELDS}
        onSubmit={vi.fn()}
        errorMessage="Credenciais inválidas"
      />
    )
    expect(screen.getByRole('alert')).toHaveTextContent('Credenciais inválidas')
  })

  it('renders the info message when there is no error', () => {
    render(
      <AuthForm
        title="Login"
        subtitle=""
        fields={FIELDS}
        onSubmit={vi.fn()}
        infoMessage="Cadastro realizado! Faça login para continuar."
      />
    )
    expect(screen.getByRole('status')).toHaveTextContent('Cadastro realizado!')
  })

  it('prioritizes the error message over the info message', () => {
    render(
      <AuthForm
        title="Login"
        subtitle=""
        fields={FIELDS}
        onSubmit={vi.fn()}
        errorMessage="Credenciais inválidas"
        infoMessage="Cadastro realizado! Faça login para continuar."
      />
    )
    expect(screen.getByRole('alert')).toHaveTextContent('Credenciais inválidas')
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('disables the submit button and shows a pending label while submitting', () => {
    render(
      <AuthForm
        title="Login"
        subtitle=""
        fields={FIELDS}
        onSubmit={vi.fn()}
        submitLabel="Entrar"
        isSubmitting
      />
    )
    const button = screen.getByRole('button', { name: /enviando/i })
    expect(button).toBeDisabled()
  })
})
