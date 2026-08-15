import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SortTabs } from './SortTabs'

describe('SortTabs', () => {
  it('marks the current sort as selected', () => {
    render(<SortTabs value="recent" onChange={vi.fn()} />)
    expect(screen.getByRole('tab', { name: 'Recentes' })).toHaveAttribute(
      'aria-selected',
      'true',
    )
    expect(screen.getByRole('tab', { name: 'Populares' })).toHaveAttribute(
      'aria-selected',
      'false',
    )
  })

  it('calls onChange with the clicked tab value', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<SortTabs value="recent" onChange={onChange} />)

    await user.click(screen.getByRole('tab', { name: 'Populares' }))
    expect(onChange).toHaveBeenCalledWith('popular')
  })
})
