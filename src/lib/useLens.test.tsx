import { act, renderHook } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { useLens } from './useLens'

afterEach(() => history.replaceState(null, '', '/'))

describe('useLens', () => {
  it('reads the initial lens from the URL', () => {
    history.replaceState(null, '', '/?lens=qa')
    const { result } = renderHook(() => useLens())
    expect(result.current[0]).toBe('quality')
  })
  it('writes the lens to the URL and removes it for engineering, keeping the hash', () => {
    history.replaceState(null, '', '/#contact')
    const { result } = renderHook(() => useLens())
    act(() => result.current[1]('product'))
    expect(result.current[0]).toBe('product')
    expect(location.search).toBe('?lens=product')
    expect(location.hash).toBe('#contact')
    act(() => result.current[1]('quality'))
    expect(location.search).toBe('?lens=qa')
    act(() => result.current[1]('engineering'))
    expect(location.search).toBe('')
    expect(location.hash).toBe('#contact')
  })
})
