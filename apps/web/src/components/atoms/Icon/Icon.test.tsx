import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Icon } from './Icon'

describe('Icon', () => {
  it('renders the ligature name as its text content', () => {
    render(<Icon name="favorite" />)
    expect(screen.getByText('favorite')).toBeInTheDocument()
  })

  it('applies the material-symbols-outlined class', () => {
    render(<Icon name="search" />)
    expect(screen.getByText('search')).toHaveClass('material-symbols-outlined')
  })

  it('is hidden from assistive technology by default', () => {
    render(<Icon name="close" />)
    expect(screen.getByText('close')).toHaveAttribute('aria-hidden', 'true')
  })
})
