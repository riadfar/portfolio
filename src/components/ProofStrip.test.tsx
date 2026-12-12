import { render, screen } from '@testing-library/react'
import { beforeAll, describe, expect, it } from 'vitest'
import { content } from '../content'
import { ProofStrip } from './ProofStrip'

beforeAll(() => {
  // Reduced motion: no count-up, so final values render immediately.
  const base = window.matchMedia.bind(window)
  window.matchMedia = (q: string) => {
    const mql = base(q)
    return Object.defineProperty(mql, 'matches', { value: q.includes('reduced-motion') })
  }
})

describe('ProofStrip', () => {
  it('renders every proof value exactly, emphasising items for the current lens', () => {
    render(<ProofStrip items={content.proof} lens="product" />)
    for (const p of content.proof) {
      const value = screen.getByText(p.value)
      const item = value.closest('li')!
      expect(item).toHaveTextContent(p.label)
      expect(item).toHaveAttribute('data-emphasis', String(p.lens.includes('product')))
    }
  })
})
