import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Input } from './Input'

describe('Input', () => {
  it('renders with placeholder', () => {
    render(<Input id="email" placeholder="usuario123" />)
    expect(screen.getByPlaceholderText('usuario123')).toBeInTheDocument()
  })

  it('is associated with an id', () => {
    render(<Input id="email" />)
    expect(screen.getByRole('textbox')).toHaveAttribute('id', 'email')
  })

  it('calls onChange when typing', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<Input id="email" onChange={onChange} />)
    await user.type(screen.getByRole('textbox'), 'abc')
    expect(onChange).toHaveBeenCalled()
  })
})
