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
})
