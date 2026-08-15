import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { PostSearchPanel } from './PostSearchPanel'

describe('PostSearchPanel', () => {
  it('renders the search box with the current value', () => {
    render(
      <PostSearchPanel
        search="react"
        onSearchChange={vi.fn()}
        availableTags={[]}
        selectedTags={[]}
        onToggleTag={vi.fn()}
        onClearTags={vi.fn()}
      />,
    )
    expect(screen.getByRole('searchbox')).toHaveValue('react')
  })

  it('calls onToggleTag when a tag chip is clicked', async () => {
    const user = userEvent.setup()
    const onToggleTag = vi.fn()
    render(
      <PostSearchPanel
        search=""
        onSearchChange={vi.fn()}
        availableTags={['React']}
        selectedTags={[]}
        onToggleTag={onToggleTag}
        onClearTags={vi.fn()}
      />,
    )
    await user.click(screen.getByRole('button', { name: 'React' }))
    expect(onToggleTag).toHaveBeenCalledWith('React')
  })
})
