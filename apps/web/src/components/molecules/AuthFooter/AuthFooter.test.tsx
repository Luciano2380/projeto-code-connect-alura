import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { AuthFooter } from './AuthFooter'

describe('AuthFooter', () => {
  it('renders default message and link text', () => {
    render(<AuthFooter />)
    expect(screen.getByText('Ainda não tem conta?')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /crie seu cadastro/i })).toBeInTheDocument()
  })

  it('renders custom props', () => {
    render(<AuthFooter message="Já tem conta?" linkText="Faça login" linkHref="/login" />)
    expect(screen.getByText('Já tem conta?')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /faça login/i })).toHaveAttribute('href', '/login')
  })
})
