import { afterEach, describe, expect, it, vi } from 'vitest'
import { applyTheme, initialTheme } from './theme'

describe('initialTheme', () => {
  it('uses OS preference when nothing is stored', () => {
    expect(initialTheme(null, true)).toBe('dark')
    expect(initialTheme(null, false)).toBe('light')
  })
  it('a valid stored value wins over OS preference', () => {
    expect(initialTheme('light', true)).toBe('light')
  })
  it('ignores an invalid stored value', () => {
    expect(initialTheme('garbage', false)).toBe('light')
  })
})

describe('applyTheme', () => {
  afterEach(() => vi.restoreAllMocks())

  it('sets data-theme and stores the choice', () => {
    applyTheme('light')
    expect(document.documentElement.dataset.theme).toBe('light')
    expect(localStorage.getItem('theme')).toBe('light')
  })
  it('does not throw when localStorage throws', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('denied')
    })
    expect(() => applyTheme('dark')).not.toThrow()
    expect(document.documentElement.dataset.theme).toBe('dark')
  })
})
