import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { PhoneFrame } from './PhoneFrame'

describe('PhoneFrame', () => {
  it('renders a lazy 540x1130 screenshot with the given alt', () => {
    render(<PhoneFrame src="/img/x.webp" alt="A test screen" />)
    const img = screen.getByAltText('A test screen')
    expect(img).toHaveAttribute('src', '/img/x.webp')
    expect(img).toHaveAttribute('width', '540')
    expect(img).toHaveAttribute('height', '1130')
    expect(img).toHaveAttribute('loading', 'lazy')
  })
})
