import { useReducedMotion } from 'motion/react'

// The section reveal used across the page (same values as MenuTek and Apps): once, 12 px, 500 ms.
export function useReveal() {
  const reduce = useReducedMotion()
  return {
    initial: reduce ? false : { opacity: 0, y: 12 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '0px 0px -10% 0px' },
    transition: { duration: 0.5, ease: 'easeOut' as const },
  } as const
}
