import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Footer } from './Footer'

describe('Footer', () => {
  it('renders the copyright and a back-to-top link', () => {
    render(<Footer />)
    expect(screen.getByText('© 2026 Riad Al Farhan')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Back to top' })).toHaveAttribute('href', '#')
  })
})
