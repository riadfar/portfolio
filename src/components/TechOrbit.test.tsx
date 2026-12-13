import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { RINGS, TechOrbit } from './TechOrbit'

describe('TechOrbit', () => {
  it('names Flutter and every orbiting tool in one accessible label', () => {
    render(<TechOrbit />)
    const label = screen.getByRole('img').getAttribute('aria-label') ?? ''
    expect(label).toMatch(/^Core stack: Flutter, /)
    for (const icon of RINGS.flatMap((r) => r.icons)) expect(label).toContain(icon.title)
  })
})
