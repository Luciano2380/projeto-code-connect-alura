import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { CommentItem } from './CommentItem'

describe('CommentItem', () => {
  it('renders the author handle and comment content', () => {
    render(
      <CommentItem
        comment={{
          id: '1',
          content: 'Muito bom!',
          author: { id: 'a1', name: 'Marcia Fontes', avatarUrl: null },
          createdAt: '2026-01-01T00:00:00.000Z',
        }}
      />,
    )
    expect(screen.getByText('@marcia.fontes')).toBeInTheDocument()
    expect(screen.getByText(/Muito bom!/)).toBeInTheDocument()
  })
})
