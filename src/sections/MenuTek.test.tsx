import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { content } from '../content'
import { MenuTek } from './MenuTek'

const { menutek } = content

describe('MenuTek', () => {
  it('renders a section with id "menutek" labelled by its heading', () => {
    render(<MenuTek />)
    const section = screen.getByRole('region', { name: /MenuTek/ })
    expect(section).toHaveAttribute('id', 'menutek')
    expect(section).toHaveAttribute('aria-labelledby', 'menutek-title')
    expect(screen.getByRole('heading', { level: 2 })).toHaveAttribute('id', 'menutek-title')
  })

  it('shows that it is still in development', () => {
    render(<MenuTek />)
    expect(screen.getByText(menutek.status)).toBeInTheDocument()
  })

  it('renders every number value and every still alt text', () => {
    render(<MenuTek />)
    for (const n of menutek.numbers) expect(screen.getByText(n.value)).toBeInTheDocument()
    for (const s of menutek.stills) expect(screen.getByAltText(s.alt)).toBeInTheDocument()
  })
})
