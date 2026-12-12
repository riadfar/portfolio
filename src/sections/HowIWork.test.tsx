import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { content } from '../content'
import { HowIWork } from './HowIWork'

const { howIWork } = content
const columns = () => Array.from(document.querySelectorAll<HTMLElement>('#how [data-current]'))

describe('HowIWork', () => {
  it('puts the current lens first and marks it', () => {
    render(<HowIWork lens="product" />)
    const [first, ...rest] = columns()
    expect(first).toHaveAttribute('data-current', 'true')
    expect(first.querySelector('h3')).toHaveTextContent(howIWork.product.title)
    for (const c of rest) expect(c).toHaveAttribute('data-current', 'false')
  })

  it('renders all three titles', () => {
    render(<HowIWork lens="product" />)
    for (const l of Object.values(howIWork)) expect(screen.getByRole('heading', { level: 3, name: l.title })).toBeInTheDocument()
  })

  it('reorders for the quality lens', () => {
    render(<HowIWork lens="quality" />)
    expect(columns()[0].querySelector('h3')).toHaveTextContent(howIWork.quality.title)
  })
})
