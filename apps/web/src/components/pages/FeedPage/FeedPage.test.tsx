import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { FeedPage } from './FeedPage'
import * as useCurrentUserModule from '../../../hooks/useCurrentUser'
import * as postsService from '../../../services/postsService'
import * as tagsService from '../../../services/tagsService'

vi.mock('../../../hooks/useCurrentUser')
vi.mock('../../../services/postsService')
vi.mock('../../../services/tagsService')

const post = {
  id: 'post-1',
  title: 'React zero to hero',
  description: 'Descrição',
  thumbnailUrl: null,
  tags: ['React'],
  author: { id: 'a1', name: 'Julio Andrade', avatarUrl: null },
  likesCount: 3,
  commentsCount: 1,
  likedByMe: false,
  createdAt: '2026-01-01T00:00:00.000Z',
}

describe('FeedPage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.mocked(useCurrentUserModule.useCurrentUser).mockReturnValue({
      user: null,
      isLoggedIn: false,
      isLoading: false,
      logout: vi.fn(),
    })
    vi.mocked(tagsService.listTags).mockResolvedValue([{ id: 't1', name: 'React' }])
    vi.mocked(postsService.listPosts).mockResolvedValue({
      data: [post],
      meta: { page: 1, limit: 10, total: 1, totalPages: 1 },
    })
  })

  it('loads and renders posts from the API', async () => {
    render(
      <MemoryRouter>
        <FeedPage />
      </MemoryRouter>,
    )

    await waitFor(() => expect(screen.getByText('React zero to hero')).toBeInTheDocument())
    expect(postsService.listPosts).toHaveBeenCalledWith(
      expect.objectContaining({ search: '', tags: [], sort: 'recent', page: 1 }),
    )
  })

  it('refetches with sort=popular when the Populares tab is clicked', async () => {
    const user = (await import('@testing-library/user-event')).default.setup()
    render(
      <MemoryRouter>
        <FeedPage />
      </MemoryRouter>,
    )
    await waitFor(() => expect(screen.getByText('React zero to hero')).toBeInTheDocument())

    await user.click(screen.getByRole('tab', { name: 'Populares' }))

    await waitFor(() =>
      expect(postsService.listPosts).toHaveBeenLastCalledWith(
        expect.objectContaining({ sort: 'popular' }),
      ),
    )
  })
})
