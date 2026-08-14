import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Divider } from './Divider'

describe('Divider', () => {
  it('renders default text', () => {
    render(<Divider />)
    expect(screen.getByText('ou entre com outras contas')).toBeInTheDocument()
  })

  it('renders custom text', () => {
    render(<Divider text="ou" />)
    expect(screen.getByText('ou')).toBeInTheDocument()
  })
})
