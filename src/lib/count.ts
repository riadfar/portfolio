export type Count = { prefix: string; target: number; suffix: string; decimals: 0 }

// Only a value that starts with its one integer (symbols like "~" allowed before it) counts up:
// "15K+", "~45K", "3,000+". "~30 → ~110" or "ASVS L2" return null.
export function parseCount(value: string): Count | null {
  const m = /^([^\p{L}\d]*)(\d{1,3}(?:,\d{3})+|\d+)(\D*)$/u.exec(value)
  if (!m) return null
  return { prefix: m[1], target: Number(m[2].replaceAll(',', '')), suffix: m[3], decimals: 0 }
}
