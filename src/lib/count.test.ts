import { describe, expect, it } from 'vitest'
import { content } from '../content'
import { parseCount } from './count'

describe('parseCount', () => {
  it('splits a leading number from its prefix and suffix', () => {
    expect(parseCount('15K+')).toEqual({ prefix: '', target: 15, suffix: 'K+', decimals: 0 })
    expect(parseCount('3,000+')).toEqual({ prefix: '', target: 3000, suffix: '+', decimals: 0 })
    expect(parseCount('~45K')).toEqual({ prefix: '~', target: 45, suffix: 'K', decimals: 0 })
    expect(parseCount('37')).toEqual({ prefix: '', target: 37, suffix: '', decimals: 0 })
  })
  it('returns null for values with more than one number or none', () => {
    expect(parseCount('94 → 1,471')).toBeNull()
    expect(parseCount('~30 → ~110 FPS')).toBeNull()
    expect(parseCount('~30 → ~110')).toBeNull()
    expect(parseCount('ASVS L2')).toBeNull()
    expect(parseCount('')).toBeNull()
  })
  it('never throws on any proof value', () => {
    for (const p of content.proof) expect(() => parseCount(p.value)).not.toThrow()
  })
})
