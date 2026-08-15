import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { CommentForm } from './CommentForm'

describe('CommentForm', () => {
  it('shows a login prompt instead of the form when logged out', () => {
    render(
      <MemoryRouter>
        <CommentForm isLoggedIn={false} onSubmit={vi.fn()} />
      </MemoryRouter>,
    )
    expect(screen.getByRole('link', { name: 'Entre' })).toBeInTheDocument()
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument()
  })

  it('submits the typed content and clears the field', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    render(
      <MemoryRouter>
        <CommentForm isLoggedIn onSubmit={onSubmit} />
      </MemoryRouter>,
    )

    const textarea = screen.getByPlaceholderText('Escreva um comentário...')
    await user.type(textarea, 'Muito bom!')
    await user.click(screen.getByRole('button', { name: 'Comentar' }))

    expect(onSubmit).toHaveBeenCalledWith('Muito bom!')
    expect(textarea).toHaveValue('')
  })

  it('disables the submit button while empty or submitting', () => {
    render(
      <MemoryRouter>
        <CommentForm isLoggedIn onSubmit={vi.fn()} isSubmitting />
      </MemoryRouter>,
    )
    expect(screen.getByRole('button', { name: 'Enviando...' })).toBeDisabled()
  })
})
