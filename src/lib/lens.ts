export type Lens = 'engineering' | 'product' | 'quality'

export const LENSES: readonly Lens[] = ['engineering', 'product', 'quality']

export function parseLens(search: string): Lens {
  const v = new URLSearchParams(search).get('lens')?.trim().toLowerCase()
  if (v === 'product') return 'product'
  if (v === 'qa' || v === 'quality') return 'quality'
  return 'engineering'
}

export function lensParam(l: Lens): 'engineering' | 'product' | 'qa' {
  return l === 'quality' ? 'qa' : l
}
