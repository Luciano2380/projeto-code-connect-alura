import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { LoginPage } from './LoginPage'

describe('LoginPage', () => {
  it('renders the login heading', () => {
    render(<LoginPage />)
    expect(screen.getByRole('heading', { name: 'Login' })).toBeInTheDocument()
  })

  it('renders email and password fields', () => {
    render(<LoginPage />)
    expect(screen.getByLabelText('Email ou usuário')).toBeInTheDocument()
    expect(screen.getByLabelText('Senha')).toBeInTheDocument()
  })

  it('renders the remember me checkbox', () => {
    render(<LoginPage />)
    expect(screen.getByLabelText('Lembrar-me')).toBeInTheDocument()
  })

  it('renders the signup footer link', () => {
    render(<LoginPage />)
    expect(screen.getByRole('link', { name: /crie seu cadastro/i })).toBeInTheDocument()
  })
})
