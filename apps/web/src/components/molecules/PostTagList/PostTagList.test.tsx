import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { PostTagList } from './PostTagList'

describe('PostTagList', () => {
  it('renders nothing when there are no tags', () => {
    const { container } = render(<PostTagList tags={[]} />)
    expect(container).toBeEmptyDOMElement()
  })

  it('renders each tag as read-only (no remove/click controls)', () => {
    render(<PostTagList tags={['React', 'Front-end']} />)
    expect(screen.getByText('React')).toBeInTheDocument()
    expect(screen.getByText('Front-end')).toBeInTheDocument()
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })
})
