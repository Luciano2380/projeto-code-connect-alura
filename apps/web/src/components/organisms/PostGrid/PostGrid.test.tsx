import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { PostGrid } from './PostGrid'
import type { PostSummary } from '../../../services/post.types'

const posts: PostSummary[] = [
  {
    id: 'post-1',
    title: 'React zero to hero',
    description: 'Descrição',
    thumbnailUrl: null,
    tags: [],
    author: { id: 'a1', name: 'Julio Andrade', avatarUrl: null },
    likesCount: 0,
    commentsCount: 0,
    likedByMe: false,
    createdAt: '2026-01-01T00:00:00.000Z',
  },
]

describe('PostGrid', () => {
  it('shows an empty state when there are no posts and it is not loading', () => {
    render(
      <MemoryRouter>
        <PostGrid
          posts={[]}
          isLoggedIn={false}
          isLoading={false}
          hasMore={false}
          onLoadMore={vi.fn()}
          onLike={vi.fn()}
        />
      </MemoryRouter>,
    )
    expect(screen.getByText('Nenhum post encontrado.')).toBeInTheDocument()
  })

  it('renders a card per post', () => {
    render(
      <MemoryRouter>
        <PostGrid
          posts={posts}
          isLoggedIn={false}
          isLoading={false}
          hasMore={false}
          onLoadMore={vi.fn()}
          onLike={vi.fn()}
        />
      </MemoryRouter>,
    )
    expect(screen.getByText('React zero to hero')).toBeInTheDocument()
  })

  it('shows "Carregar mais" only when hasMore is true and not loading', async () => {
    const user = userEvent.setup()
    const onLoadMore = vi.fn()
    render(
      <MemoryRouter>
        <PostGrid
          posts={posts}
          isLoggedIn={false}
          isLoading={false}
          hasMore
          onLoadMore={onLoadMore}
          onLike={vi.fn()}
        />
      </MemoryRouter>,
    )
    await user.click(screen.getByRole('button', { name: 'Carregar mais' }))
    expect(onLoadMore).toHaveBeenCalledOnce()
  })

  it('calls onLike with the post id when liking a card', async () => {
    const user = userEvent.setup()
    const onLike = vi.fn()
    render(
      <MemoryRouter>
        <PostGrid
          posts={posts}
          isLoggedIn
          isLoading={false}
          hasMore={false}
          onLoadMore={vi.fn()}
          onLike={onLike}
        />
      </MemoryRouter>,
    )
    await user.click(screen.getByLabelText('Curtir post'))
    expect(onLike).toHaveBeenCalledWith('post-1')
  })
})
