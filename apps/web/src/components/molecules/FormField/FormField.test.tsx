import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { FormField } from './FormField'

describe('FormField', () => {
  it('renders label linked to input', () => {
    render(<FormField id="email" label="Email ou usuário" />)
    expect(screen.getByLabelText('Email ou usuário')).toBeInTheDocument()
  })

  it('passes inputProps to input', () => {
    render(<FormField id="email" label="Email" inputProps={{ placeholder: 'ex@email.com' }} />)
    expect(screen.getByPlaceholderText('ex@email.com')).toBeInTheDocument()
  })
})
