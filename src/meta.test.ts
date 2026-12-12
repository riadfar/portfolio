import { describe, expect, it } from 'vitest'
import html from '../index.html?raw'

const attr = (sel: RegExp) => html.match(sel)?.[1]

describe('index.html head', () => {
  it('has a description of at most 155 characters that never mentions MenuTek', () => {
    const d = attr(/<meta name="description" content="([^"]+)"/)
    expect(d).toBeDefined()
    expect(d!.length).toBeLessThanOrEqual(155)
    expect(d).not.toMatch(/menutek/i)
  })
  it('points og:image at an absolute https URL to /og.png', () => {
    expect(attr(/<meta property="og:image" content="([^"]+)"/)).toMatch(/^https:\/\/[^/]+\/og\.png$/)
  })
  it('has og:url, a canonical link and a favicon', () => {
    expect(attr(/<meta property="og:url" content="([^"]+)"/)).toBe('https://riad-alfarhan.netlify.app/')
    expect(attr(/<link rel="canonical" href="([^"]+)"/)).toBe('https://riad-alfarhan.netlify.app/')
    expect(html).toMatch(/<link rel="icon" type="image\/svg\+xml" href="\/favicon\.svg"/)
  })
})
