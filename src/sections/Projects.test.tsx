import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Projects } from './Projects'

describe('Projects', () => {
  it('leads with Talix', () => {
    render(<Projects />)
    expect(screen.getAllByRole('heading', { level: 3 })[0]).toHaveTextContent('Talix')
  })

  it('links only Minesweeper, to GitHub in a new tab', () => {
    render(<Projects />)
    const links = screen.getAllByRole('link')
    expect(links).toHaveLength(1)
    expect(links[0]).toHaveAttribute('href', 'https://github.com/riadfar/minesweeper')
    expect(links[0]).toHaveAttribute('target', '_blank')
    expect(links[0].getAttribute('rel')).toContain('noopener')
    expect(links[0]).toHaveAccessibleName(/Source on GitHub/)
  })
})
