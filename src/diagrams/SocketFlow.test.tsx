import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { SocketFlow } from './SocketFlow'

describe('SocketFlow', () => {
  it('is an image with a title and a description', () => {
    const { container } = render(<SocketFlow />)
    const svg = screen.getByRole('img')
    expect(svg).toHaveAccessibleName(/Socket\.IO/)
    expect(svg).toHaveAccessibleDescription(/.{40,}/)
    expect(container.querySelector('title')?.textContent).toBeTruthy()
    expect(container.querySelector('desc')?.textContent).toBeTruthy()
  })

  it('shows the key labels', () => {
    const { container } = render(<SocketFlow />)
    const text = container.textContent ?? ''
    for (const label of ['Socket.IO', 'REST', 'ack', 'token', '#id']) expect(text).toContain(label)
  })
})
