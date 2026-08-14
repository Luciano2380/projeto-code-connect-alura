import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { AuthBanner } from './AuthBanner'

describe('AuthBanner', () => {
  it('renders the banner image with correct src', () => {
    render(<AuthBanner bannerSrc="/banner-login.png" bannerAlt="Descrição" />)
    expect(screen.getByAltText('Descrição')).toHaveAttribute('src', '/banner-login.png')
  })

  it('renders the logo', () => {
    render(<AuthBanner bannerSrc="/banner-login.png" logoSrc="/Logo.svg" />)
    expect(screen.getByAltText('Code Connect')).toBeInTheDocument()
  })
})
