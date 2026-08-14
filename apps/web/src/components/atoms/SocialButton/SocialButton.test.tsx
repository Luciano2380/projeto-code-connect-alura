import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SocialButton } from './SocialButton'

describe('SocialButton', () => {
  it('renders label', () => {
    render(<SocialButton iconSrc="/Github.png" iconAlt="Github" label="Github" />)
    expect(screen.getByText('Github')).toBeInTheDocument()
  })

  it('has accessible aria-label', () => {
    render(<SocialButton iconSrc="/Github.png" iconAlt="Github" label="Github" />)
    expect(screen.getByRole('button', { name: /entrar com github/i })).toBeInTheDocument()
  })

  it('calls onClick when clicked', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    render(<SocialButton iconSrc="/Github.png" iconAlt="Github" label="Github" onClick={onClick} />)
    await user.click(screen.getByRole('button'))
    expect(onClick).toHaveBeenCalledOnce()
  })
})
