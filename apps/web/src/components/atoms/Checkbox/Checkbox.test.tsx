import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Checkbox } from './Checkbox'

describe('Checkbox', () => {
  it('renders label text', () => {
    render(<Checkbox id="cb" label="Lembrar-me" checked={false} onChange={() => {}} />)
    expect(screen.getByLabelText('Lembrar-me')).toBeInTheDocument()
  })

  it('reflects checked state', () => {
    render(<Checkbox id="cb" label="Lembrar-me" checked={true} onChange={() => {}} />)
    expect(screen.getByRole('checkbox')).toBeChecked()
  })

  it('calls onChange when clicked', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<Checkbox id="cb" label="Lembrar-me" checked={false} onChange={onChange} />)
    await user.click(screen.getByRole('checkbox'))
    expect(onChange).toHaveBeenCalledWith(true)
  })
})
