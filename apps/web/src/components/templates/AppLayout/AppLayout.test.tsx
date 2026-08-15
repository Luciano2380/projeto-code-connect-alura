import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { AppLayout } from './AppLayout'
import * as useCurrentUserModule from '../../../hooks/useCurrentUser'

vi.mock('../../../hooks/useCurrentUser')

describe('AppLayout', () => {
  it('renders the sidebar and the page content', () => {
    vi.mocked(useCurrentUserModule.useCurrentUser).mockReturnValue({
      user: null,
      isLoggedIn: false,
      isLoading: false,
      logout: vi.fn(),
    })

    render(
      <MemoryRouter>
        <AppLayout>
          <p>Conteúdo da página</p>
        </AppLayout>
      </MemoryRouter>,
    )

    expect(screen.getByRole('link', { name: 'Ir para o feed' })).toBeInTheDocument()
    expect(screen.getByText('Conteúdo da página')).toBeInTheDocument()
  })
})
