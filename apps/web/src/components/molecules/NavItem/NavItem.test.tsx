import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { NavItem } from './NavItem'

describe('NavItem', () => {
  it('renders a link when "to" is provided', () => {
    render(
      <MemoryRouter>
        <NavItem icon="feed" label="Feed" to="/posts" />
      </MemoryRouter>,
    )
    expect(screen.getByRole('link', { name: /feed/i })).toHaveAttribute('href', '/posts')
  })

  it('renders a non-interactive element when "to" is not provided', () => {
    render(
      <MemoryRouter>
        <NavItem icon="info" label="Sobre nós" />
      </MemoryRouter>,
    )
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
    expect(screen.getByText('Sobre nós').closest('[aria-disabled]')).toBeInTheDocument()
  })
})
