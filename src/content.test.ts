import { describe, expect, it } from 'vitest'
import { content } from './content'
import { LENSES } from './lib/lens'

const json = JSON.stringify(content)
const BANNED = [
  'seamless', 'elevate', 'passionate', 'unlock', 'leverage', 'cutting-edge',
  'synergy', 'world-class', 'innovative', 'rockstar', 'ninja', 'guru',
]

describe('content copy rules', () => {
  it('contains no phone number', () => {
    expect(json).not.toMatch(/\+?963|09\d{8}|\b9\d{8}\b/)
  })
  it('contains no banned words, emoji or exclamation marks', () => {
    for (const w of BANNED) expect(json.toLowerCase()).not.toContain(w)
    expect(json).not.toMatch(/\p{Extended_Pictographic}/u)
    expect(json).not.toContain('!')
  })
  it('uses https for every external URL', () => {
    const urls = json.match(/[a-z]+:\/\/[^"\s]+/gi) ?? []
    expect(urls.length).toBeGreaterThan(0)
    for (const u of urls) expect(u.startsWith('https://')).toBe(true)
  })
})

describe('proof strip', () => {
  it('has 4-6 items and at least 3 per lens', () => {
    expect(content.proof.length).toBeGreaterThanOrEqual(4)
    expect(content.proof.length).toBeLessThanOrEqual(6)
    for (const l of LENSES) {
      expect(content.proof.filter((p) => p.lens.includes(l)).length).toBeGreaterThanOrEqual(3)
    }
  })
})

describe('verifiable work first', () => {
  it('hero headline, lens summaries and proof labels never mention MenuTek', () => {
    const { headline, byLens } = content.hero
    const strings = [
      headline.before + headline.accent + headline.after,
      ...Object.values(byLens).map((l) => l.summary),
      ...content.proof.flatMap((p) => [p.value, p.label]),
    ]
    for (const s of strings) expect(s).not.toMatch(/menutek/i)
  })
  it('MenuTek carries a visible in-development status', () => {
    expect(content.menutek.status).toBe('In development — not yet released')
  })
})

describe('apps', () => {
  it('are in the agreed order', () => {
    expect(content.apps.map((a) => a.id)).toEqual(['albareq', 'albareq-captain', 'wadily-captain', 'wadily'])
  })
  it('customer apps have store links, captain apps do not', () => {
    for (const a of content.apps) {
      if (a.kind === 'customer') expect(a.stores).toBeDefined()
      else expect(a.stores).toBeUndefined()
    }
  })
  it('wire diagrams and shots as agreed', () => {
    const byId = Object.fromEntries(content.apps.map((a) => [a.id, a]))
    expect(byId['wadily-captain'].shots).toHaveLength(0)
    expect(byId['wadily-captain'].diagram).toBe('tracking')
    expect(byId['albareq-captain'].diagram).toBe('socket')
  })
  it('no app shows more than 4 screenshots', () => {
    for (const a of content.apps) expect(a.shots.length).toBeLessThanOrEqual(4)
  })
  it('every shot has real alt text', () => {
    for (const s of content.apps.flatMap((a) => a.shots)) expect(s.alt.length).toBeGreaterThanOrEqual(20)
  })
})

describe('images', () => {
  it('every image src is a webp under /img/', () => {
    const srcs = [
      content.person.photo,
      ...content.menutek.stills.map((s) => s.src),
      ...content.apps.flatMap((a) => a.shots.map((s) => s.src)),
    ]
    for (const src of srcs) expect(src).toMatch(/^\/img\/.+\.webp$/)
    for (const s of content.menutek.stills) expect(s.alt.length).toBeGreaterThanOrEqual(20)
  })
})
