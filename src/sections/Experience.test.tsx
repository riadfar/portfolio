import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { content } from '../content'
import { Experience } from './Experience'

describe('Experience', () => {
  it('renders every org and period', () => {
    render(<Experience />)
    for (const e of content.experience) {
      expect(screen.getByText(e.org)).toBeInTheDocument()
      expect(screen.getByText(e.period)).toBeInTheDocument()
    }
  })

  it('lists Rightware before AYAS', () => {
    render(<Experience />)
    const rightware = screen.getByText('Rightware L.L.C')
    const ayas = screen.getByText('AYAS')
    expect(rightware.compareDocumentPosition(ayas) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  })
})
