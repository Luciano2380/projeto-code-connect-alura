import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { PostCard } from './PostCard'
import type { PostSummary } from '../../../services/post.types'

const post: PostSummary = {
  id: 'post-1',
  title: 'React zero to hero',
  description: 'Um projeto completo de React',
  thumbnailUrl: null,
  tags: ['React'],
  author: { id: 'a1', name: 'Julio Andrade', avatarUrl: null },
  likesCount: 3,
  commentsCount: 1,
  likedByMe: false,
  createdAt: '2026-01-01T00:00:00.000Z',
}

describe('PostCard', () => {
  it('renders the title, description and tags', () => {
    render(
      <MemoryRouter>
        <PostCard post={post} isLoggedIn onLike={vi.fn()} />
      </MemoryRouter>,
    )
    expect(screen.getByText('React zero to hero')).toBeInTheDocument()
    expect(screen.getByText('Um projeto completo de React')).toBeInTheDocument()
    expect(screen.getByText('React', { selector: 'span' })).toBeInTheDocument()
  })

  it('links the compact variant to the post details page', () => {
    render(
      <MemoryRouter>
        <PostCard post={post} variant="compact" isLoggedIn onLike={vi.fn()} />
      </MemoryRouter>,
    )
    const links = screen.getAllByRole('link')
    expect(links.some((link) => link.getAttribute('href') === '/posts/post-1')).toBe(true)
  })

  it('does not link to the post details page in the full variant', () => {
    render(
      <MemoryRouter>
        <PostCard post={post} variant="full" isLoggedIn onLike={vi.fn()} />
      </MemoryRouter>,
    )
    expect(screen.queryByRole('link', { name: /post-1/ })).not.toBeInTheDocument()
    expect(
      screen.queryAllByRole('link').filter((link) => link.getAttribute('href') === '/posts/post-1'),
    ).toHaveLength(0)
  })

  it('renders post actions with the correct counts', () => {
    render(
      <MemoryRouter>
        <PostCard post={post} isLoggedIn onLike={vi.fn()} />
      </MemoryRouter>,
    )
    expect(screen.getByLabelText('Curtir post')).toHaveTextContent('3')
    expect(screen.getByLabelText('Comentar no post')).toHaveTextContent('1')
  })
})
