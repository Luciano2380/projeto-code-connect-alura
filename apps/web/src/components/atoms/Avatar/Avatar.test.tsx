import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { Avatar } from './Avatar'

describe('Avatar', () => {
  it('renders an image when src is provided', () => {
    render(<Avatar name="Ada Lovelace" src="https://example.com/avatar.png" />)
    expect(screen.getByRole('img', { name: 'Avatar de Ada Lovelace' })).toHaveAttribute(
      'src',
      'https://example.com/avatar.png',
    )
  })

  it('renders initials when there is no src', () => {
    render(<Avatar name="Ada Lovelace" />)
    expect(screen.getByText('AL')).toBeInTheDocument()
  })

  it('falls back to initials when the image fails to load', () => {
    render(<Avatar name="Ada Lovelace" src="https://example.com/broken.png" />)
    const img = screen.getByRole('img', { name: 'Avatar de Ada Lovelace' })
    fireEvent.error(img)
    expect(screen.getByText('AL')).toBeInTheDocument()
  })
})
