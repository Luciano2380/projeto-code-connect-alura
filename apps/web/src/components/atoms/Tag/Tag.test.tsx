import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Tag } from './Tag'

describe('Tag', () => {
  it('renders its label', () => {
    render(<Tag>React</Tag>)
    expect(screen.getByText('React')).toBeInTheDocument()
  })

  it('does not render a remove button when onRemove is not provided', () => {
    render(<Tag>React</Tag>)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('calls onRemove when the remove button is clicked', async () => {
    const user = userEvent.setup()
    const onRemove = vi.fn()
    render(<Tag onRemove={onRemove}>React</Tag>)

    await user.click(screen.getByRole('button', { name: 'Remover React' }))
    expect(onRemove).toHaveBeenCalledOnce()
  })

  it('renders as a clickable button when onClick is provided', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    render(<Tag onClick={onClick}>React</Tag>)

    await user.click(screen.getByRole('button', { name: 'React' }))
    expect(onClick).toHaveBeenCalledOnce()
  })
})
