import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Hero } from './Hero'

const renderHero = () => render(<Hero lens="engineering" onLensChange={() => {}} />)

describe('Hero', () => {
  it('leads to the delivery apps with a plain link', () => {
    renderHero()
    expect(screen.getByRole('link', { name: /See my work/ })).toHaveAttribute('href', '#apps')
  })

  it('never mentions MenuTek, in text or attributes, under any lens', () => {
    const { container } = renderHero()
    expect(screen.getByRole('heading', { level: 1 }).textContent).not.toMatch(/menutek/i)
    // All three lens summaries are in the DOM; innerHTML also covers aria-labels and hrefs.
    expect(container.innerHTML).not.toMatch(/menutek/i)
  })
})
