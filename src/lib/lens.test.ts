import { describe, expect, it } from 'vitest'
import { LENSES, lensParam, parseLens } from './lens'

describe('parseLens', () => {
  it('reads known lens values', () => {
    expect(parseLens('?lens=product')).toBe('product')
    expect(parseLens('?lens=engineering')).toBe('engineering')
    expect(parseLens('?lens=qa')).toBe('quality')
    expect(parseLens('?lens=quality')).toBe('quality')
  })
  it('falls back to engineering for unknown, empty or missing values', () => {
    expect(parseLens('?lens=xyz')).toBe('engineering')
    expect(parseLens('')).toBe('engineering')
    expect(parseLens('?other=1')).toBe('engineering')
  })
  it('is case-insensitive and trims whitespace', () => {
    expect(parseLens('?lens=%20Product%20')).toBe('product')
    expect(parseLens('?lens=QA')).toBe('quality')
  })
})

describe('lensParam', () => {
  it('maps quality to qa', () => {
    expect(lensParam('quality')).toBe('qa')
  })
  it('round-trips through parseLens for every lens', () => {
    expect(LENSES).toEqual(['engineering', 'product', 'quality'])
    for (const l of LENSES) expect(parseLens('?lens=' + lensParam(l))).toBe(l)
  })
})
