import { act, fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { content } from '../content'
import { PLAY_DEMO_EVENT } from '../lib/events'
import { VideoEmbed } from './VideoEmbed'

const { video } = content.menutek
const props = {
  embedUrl: video.embed,
  viewUrl: video.view,
  poster: { src: '/img/menutek-tablet.webp', alt: 'Tablet menu', width: 1400, height: 875 },
  title: 'MenuTek demo video',
  durationLabel: video.durationLabel,
}

const driveLink = () => screen.getByRole('link', { name: /Open on Google Drive/ })

describe('VideoEmbed', () => {
  it('shows only the poster button before activation, no iframe', () => {
    const { container } = render(<VideoEmbed {...props} />)
    expect(container.querySelector('iframe')).toBeNull()
    expect(screen.getByRole('button', { name: /Play the MenuTek demo/ })).toBeInTheDocument()
    expect(driveLink()).toHaveAttribute('href', video.view)
  })

  it('loads the Drive preview iframe on click and keeps the Drive link', () => {
    render(<VideoEmbed {...props} />)
    fireEvent.click(screen.getByRole('button', { name: /Play the MenuTek demo/ }))
    const frame = screen.getByTitle(props.title)
    expect(frame.tagName).toBe('IFRAME')
    expect(frame.getAttribute('src')).toContain('/preview')
    expect(driveLink()).toHaveAttribute('href', video.view)
  })

  it('starts on the hero PLAY_DEMO_EVENT', () => {
    const { container } = render(<VideoEmbed {...props} />)
    act(() => {
      window.dispatchEvent(new Event(PLAY_DEMO_EVENT))
    })
    expect(container.querySelector('iframe')).not.toBeNull()
  })

  it('shows "Loading video…" until the iframe loads', () => {
    render(<VideoEmbed {...props} />)
    fireEvent.click(screen.getByRole('button', { name: /Play the MenuTek demo/ }))
    expect(screen.getByText('Loading video…')).toBeInTheDocument()
    fireEvent.load(screen.getByTitle(props.title))
    expect(screen.queryByText('Loading video…')).toBeNull()
  })
})
