import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { SocialLoginGroup } from './SocialLoginGroup'

describe('SocialLoginGroup', () => {
  it('renders Github and Gmail buttons', () => {
    render(<SocialLoginGroup />)
    expect(screen.getByRole('button', { name: /entrar com github/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /entrar com gmail/i })).toBeInTheDocument()
  })
})
