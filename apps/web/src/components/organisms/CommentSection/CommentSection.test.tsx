import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { CommentSection } from './CommentSection'

describe('CommentSection', () => {
  it('shows a loading state', () => {
    render(
      <MemoryRouter>
        <CommentSection comments={[]} isLoading isLoggedIn={false} onSubmitComment={vi.fn()} />
      </MemoryRouter>,
    )
    expect(screen.getByText('Carregando comentários...')).toBeInTheDocument()
  })

  it('shows an empty state when there are no comments', () => {
    render(
      <MemoryRouter>
        <CommentSection
          comments={[]}
          isLoading={false}
          isLoggedIn={false}
          onSubmitComment={vi.fn()}
        />
      </MemoryRouter>,
    )
    expect(screen.getByText(/nenhum comentário ainda/i)).toBeInTheDocument()
  })

  it('lists the comments', () => {
    render(
      <MemoryRouter>
        <CommentSection
          comments={[
            {
              id: 'c1',
              content: 'Muito bom!',
              author: { id: 'a1', name: 'Marcia Fontes', avatarUrl: null },
              createdAt: '2026-01-01T00:00:00.000Z',
            },
          ]}
          isLoading={false}
          isLoggedIn={false}
          onSubmitComment={vi.fn()}
        />
      </MemoryRouter>,
    )
    expect(screen.getByText(/Muito bom!/)).toBeInTheDocument()
  })

  it('submits a new comment when logged in', async () => {
    const user = userEvent.setup()
    const onSubmitComment = vi.fn()
    render(
      <MemoryRouter>
        <CommentSection
          comments={[]}
          isLoading={false}
          isLoggedIn
          onSubmitComment={onSubmitComment}
        />
      </MemoryRouter>,
    )

    await user.type(screen.getByPlaceholderText('Escreva um comentário...'), 'Muito bom!')
    await user.click(screen.getByRole('button', { name: 'Comentar' }))
    expect(onSubmitComment).toHaveBeenCalledWith('Muito bom!')
  })
})
