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

  it('renders a custom link icon', () => {
    render(<AuthFooter linkIcon={{ src: '/login.png', alt: 'ícone de login', width: 20, height: 18 }} />)
    const icon = screen.getByAltText('ícone de login')
    expect(icon).toHaveAttribute('src', '/login.png')
    expect(icon).toHaveAttribute('width', '20')
    expect(icon).toHaveAttribute('height', '18')
  })
})
