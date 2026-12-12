import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { TrackingEngine } from './TrackingEngine'

describe('TrackingEngine', () => {
  it('is an image with a title and a description', () => {
    const { container } = render(<TrackingEngine />)
    const svg = screen.getByRole('img')
    expect(svg).toHaveAccessibleName(/tracking/i)
    expect(svg).toHaveAccessibleDescription(/.{40,}/)
    expect(container.querySelector('title')?.textContent).toBeTruthy()
    expect(container.querySelector('desc')?.textContent).toBeTruthy()
  })

  it('shows the key labels', () => {
    const { container } = render(<TrackingEngine />)
    const text = container.textContent ?? ''
    for (const label of ['AlarmManager', 'watchdog', 'Xiaomi', 'process', 'Sync policies']) expect(text).toContain(label)
  })
})
