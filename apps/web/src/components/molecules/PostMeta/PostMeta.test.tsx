import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { PostMeta } from './PostMeta'

describe('PostMeta', () => {
  it('renders the author avatar and handle', () => {
    render(<PostMeta author={{ id: '1', name: 'Julio Andrade', avatarUrl: null }} />)
    expect(screen.getByText('@julio.andrade')).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Avatar de Julio Andrade' })).toBeInTheDocument()
  })
})
