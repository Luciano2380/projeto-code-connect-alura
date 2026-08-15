import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { PostActions } from './PostActions'

const baseProps = {
  likesCount: 5,
  commentsCount: 2,
  likedByMe: false,
  onLike: vi.fn(),
}

describe('PostActions', () => {
  it('renders like and comment counts', () => {
    render(
      <MemoryRouter>
        <PostActions {...baseProps} isLoggedIn onLike={vi.fn()} />
      </MemoryRouter>,
    )
    expect(screen.getByLabelText('Curtir post')).toHaveTextContent('5')
    expect(screen.getByLabelText('Comentar no post')).toHaveTextContent('2')
  })

  it('calls onLike when logged in', async () => {
    const user = userEvent.setup()
    const onLike = vi.fn()
    render(
      <MemoryRouter>
        <PostActions {...baseProps} isLoggedIn onLike={onLike} />
      </MemoryRouter>,
    )

    await user.click(screen.getByLabelText('Curtir post'))
    expect(onLike).toHaveBeenCalledOnce()
  })

  it('redirects to /login instead of calling onLike when anonymous', async () => {
    const user = userEvent.setup()
    const onLike = vi.fn()
    render(
      <MemoryRouter initialEntries={['/posts/1']}>
        <PostActions {...baseProps} isLoggedIn={false} onLike={onLike} />
      </MemoryRouter>,
    )

    await user.click(screen.getByLabelText('Curtir post'))
    expect(onLike).not.toHaveBeenCalled()
  })

  it('always calls onShare, regardless of login state', async () => {
    const user = userEvent.setup()
    const onShare = vi.fn()
    render(
      <MemoryRouter>
        <PostActions {...baseProps} isLoggedIn={false} onShare={onShare} />
      </MemoryRouter>,
    )

    await user.click(screen.getByLabelText('Compartilhar post'))
    expect(onShare).toHaveBeenCalledOnce()
  })
})
