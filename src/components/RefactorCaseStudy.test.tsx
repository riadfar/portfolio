import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { RefactorCaseStudy } from './RefactorCaseStudy'

describe('RefactorCaseStudy', () => {
  it('starts closed and carries the CV figures', () => {
    const { container } = render(<RefactorCaseStudy />)
    expect(container.querySelector('details')).not.toHaveAttribute('open')
    for (const v of ['~50K', '94 → 1,471', '~30 → ~110']) expect(screen.getByText(v)).toBeInTheDocument()
  })
})
