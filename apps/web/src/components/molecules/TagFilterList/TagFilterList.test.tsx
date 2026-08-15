import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { TagFilterList } from './TagFilterList'

describe('TagFilterList', () => {
  it('renders nothing when there are no available tags', () => {
    const { container } = render(
      <TagFilterList
        availableTags={[]}
        selectedTags={[]}
        onToggle={vi.fn()}
        onClearAll={vi.fn()}
      />,
    )
    expect(container).toBeEmptyDOMElement()
  })

  it('renders selected tags as removable and the rest as clickable', () => {
    render(
      <TagFilterList
        availableTags={['React', 'Front-end']}
        selectedTags={['React']}
        onToggle={vi.fn()}
        onClearAll={vi.fn()}
      />,
    )
    expect(screen.getByRole('button', { name: 'Remover React' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Front-end' })).toBeInTheDocument()
  })

  it('calls onToggle when a tag is clicked', async () => {
    const user = userEvent.setup()
    const onToggle = vi.fn()
    render(
      <TagFilterList
        availableTags={['React']}
        selectedTags={[]}
        onToggle={onToggle}
        onClearAll={vi.fn()}
      />,
    )

    await user.click(screen.getByRole('button', { name: 'React' }))
    expect(onToggle).toHaveBeenCalledWith('React')
  })

  it('only shows "Limpar tudo" when there is at least one selected tag', async () => {
    const user = userEvent.setup()
    const onClearAll = vi.fn()
    render(
      <TagFilterList
        availableTags={['React']}
        selectedTags={['React']}
        onToggle={vi.fn()}
        onClearAll={onClearAll}
      />,
    )

    await user.click(screen.getByRole('button', { name: 'Limpar tudo' }))
    expect(onClearAll).toHaveBeenCalledOnce()
  })
})
