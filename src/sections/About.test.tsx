import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { content } from '../content'
import { About } from './About'

describe('About', () => {
  it('shows the portrait with its intrinsic size', () => {
    render(<About />)
    const img = screen.getByAltText('Portrait of Riad Al Farhan')
    expect(img).toHaveAttribute('width', '800')
    expect(img).toHaveAttribute('height', '1000')
  })

  it('renders the about paragraphs, the degree and every language', () => {
    render(<About />)
    for (const p of content.about.paragraphs) expect(screen.getByText(p)).toBeInTheDocument()
    expect(screen.getByText(content.education.degree)).toBeInTheDocument()
    for (const l of content.languages) expect(screen.getByText(l.name)).toBeInTheDocument()
  })
})
