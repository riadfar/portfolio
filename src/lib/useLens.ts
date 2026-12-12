import { useCallback, useState } from 'react'
import { type Lens, lensParam, parseLens } from './lens'

export function useLens(): [Lens, (l: Lens) => void] {
  const [lens, setLensState] = useState(() => parseLens(window.location.search))
  const setLens = useCallback((l: Lens) => {
    setLensState(l)
    const url = new URL(window.location.href)
    if (l === 'engineering') url.searchParams.delete('lens')
    else url.searchParams.set('lens', lensParam(l))
    history.replaceState(history.state, '', url)
  }, [])
  return [lens, setLens]
}
