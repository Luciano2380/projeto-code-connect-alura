import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { CreatePostPage } from './CreatePostPage'
import * as useCurrentUserModule from '../../../hooks/useCurrentUser'
import * as postsService from '../../../services/postsService'

vi.mock('../../../hooks/useCurrentUser')
vi.mock('../../../services/postsService')

const mockNavigate = vi.fn()
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom')
  return { ...actual, useNavigate: () => mockNavigate }
})

describe('CreatePostPage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.mocked(useCurrentUserModule.useCurrentUser).mockReturnValue({
      user: { id: 'u1', name: 'Ada Lovelace', email: 'ada@example.com', createdAt: '2026-01-01' },
      isLoggedIn: true,
      isLoading: false,
      logout: vi.fn(),
    })
  })

  it('keeps the submit button disabled until title and description are filled', async () => {
    render(
      <MemoryRouter>
        <CreatePostPage />
      </MemoryRouter>,
    )
    expect(screen.getByRole('button', { name: 'Publicar' })).toBeDisabled()
  })

  it('adds a tag when pressing Enter in the tags field', async () => {
    const user = userEvent.setup()
    render(
      <MemoryRouter>
        <CreatePostPage />
      </MemoryRouter>,
    )

    const tagInput = screen.getByPlaceholderText('Digite e pressione Enter')
    await user.type(tagInput, 'React{Enter}')

    expect(screen.getByRole('button', { name: 'Remover React' })).toBeInTheDocument()
    expect(tagInput).toHaveValue('')
  })

  it('submits the post and navigates to its details page', async () => {
    const user = userEvent.setup()
    vi.mocked(postsService.createPost).mockResolvedValue({
      id: 'new-post',
      title: 'Meu projeto',
      description: 'Descrição',
      code: null,
      thumbnailUrl: null,
      tags: [],
      author: { id: 'u1', name: 'Ada Lovelace', avatarUrl: null },
      likesCount: 0,
      commentsCount: 0,
      likedByMe: false,
      createdAt: '2026-01-01T00:00:00.000Z',
    })

    render(
      <MemoryRouter>
        <CreatePostPage />
      </MemoryRouter>,
    )

    await user.type(screen.getByLabelText('Nome do projeto'), 'Meu projeto')
    await user.type(screen.getByLabelText('Descrição'), 'Descrição do projeto')
    await user.click(screen.getByRole('button', { name: 'Publicar' }))

    await waitFor(() => expect(postsService.createPost).toHaveBeenCalled())
    expect(mockNavigate).toHaveBeenCalledWith('/posts/new-post')
  })
})
