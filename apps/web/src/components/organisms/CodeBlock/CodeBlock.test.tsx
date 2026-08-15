import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { CodeBlock } from './CodeBlock'

describe('CodeBlock', () => {
  it('renders nothing when there is no code', () => {
    const { container } = render(<CodeBlock code={null} />)
    expect(container).toBeEmptyDOMElement()
  })

  it('renders the code content when provided', () => {
    render(<CodeBlock code="const x = 1;" />)
    expect(screen.getByText('Código:')).toBeInTheDocument()
    expect(screen.getByText('const x = 1;')).toBeInTheDocument()
  })
})
