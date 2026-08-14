import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { AuthLayout } from './AuthLayout'

describe('AuthLayout', () => {
  it('renders banner and form slots', () => {
    render(
      <AuthLayout
        banner={<div>Banner</div>}
        form={<div>Form</div>}
      />
    )
    expect(screen.getByText('Banner')).toBeInTheDocument()
    expect(screen.getByText('Form')).toBeInTheDocument()
  })
})
