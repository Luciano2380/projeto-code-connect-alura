import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { PostDetailsPage } from './PostDetailsPage'
import * as useCurrentUserModule from '../../../hooks/useCurrentUser'
import * as postsService from '../../../services/postsService'

vi.mock('../../../hooks/useCurrentUser')
vi.mock('../../../services/postsService')

const post = {
  id: 'post-1',
  title: 'React zero to hero',
  description: 'Descrição completa',
  code: 'const x = 1;',
  thumbnailUrl: null,
  tags: ['React'],
  author: { id: 'a1', name: 'Julio Andrade', avatarUrl: null },
  likesCount: 3,
  commentsCount: 1,
  likedByMe: false,
  createdAt: '2026-01-01T00:00:00.000Z',
}

function renderPage() {
  return render(
    <MemoryRouter initialEntries={['/posts/post-1']}>
      <Routes>
        <Route path="/posts/:id" element={<PostDetailsPage />} />
      </Routes>
    </MemoryRouter>,
  )
}

describe('PostDetailsPage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.mocked(useCurrentUserModule.useCurrentUser).mockReturnValue({
      user: null,
      isLoggedIn: false,
      isLoading: false,
      logout: vi.fn(),
    })
    vi.mocked(postsService.listComments).mockResolvedValue([])
  })

  it('renders the post and its code block', async () => {
    vi.mocked(postsService.getPost).mockResolvedValue(post)

    renderPage()

    await waitFor(() => expect(screen.getByText('React zero to hero')).toBeInTheDocument())
    expect(screen.getByText('const x = 1;')).toBeInTheDocument()
  })

  it('shows a not-found message when the post does not exist', async () => {
    vi.mocked(postsService.getPost).mockRejectedValue(new Error('404'))

    renderPage()

    await waitFor(() => expect(screen.getByText('Post não encontrado.')).toBeInTheDocument())
  })
})
