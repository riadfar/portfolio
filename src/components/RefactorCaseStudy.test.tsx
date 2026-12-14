import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { RefactorCaseStudy } from './RefactorCaseStudy'

describe('RefactorCaseStudy', () => {
  it('shows the problem and the CV figures', () => {
    render(<RefactorCaseStudy problem="The old app" />)
    expect(screen.getByText('The old app')).toBeInTheDocument()
    for (const v of ['~50K', '~30 → ~110']) expect(screen.getByText(v)).toBeInTheDocument()
  })
})
