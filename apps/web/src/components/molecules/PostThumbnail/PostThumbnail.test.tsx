import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { PostThumbnail } from './PostThumbnail'

describe('PostThumbnail', () => {
  it('renders the image when thumbnailUrl is provided', () => {
    render(<PostThumbnail thumbnailUrl="https://example.com/thumb.png" alt="Post X" />)
    expect(screen.getByRole('img', { name: 'Post X' })).toHaveAttribute(
      'src',
      'https://example.com/thumb.png',
    )
  })

  it('renders a placeholder when thumbnailUrl is null', () => {
    render(<PostThumbnail thumbnailUrl={null} alt="Post X" />)
    expect(screen.getByRole('img', { name: 'Post X' })).not.toHaveAttribute('src')
  })

  it('falls back to the placeholder when the image fails to load', () => {
    render(<PostThumbnail thumbnailUrl="https://example.com/broken.png" alt="Post X" />)
    fireEvent.error(screen.getByRole('img', { name: 'Post X' }))
    expect(screen.getByRole('img', { name: 'Post X' })).not.toHaveAttribute('src')
  })
})
