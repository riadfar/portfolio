import { useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'

// Real screens from the shipped apps, shown on the desk phone in turn.
export const PHONE_SHOTS = ['/img/albareq-home.webp', '/img/wadily-home.webp', '/img/captain-order.webp']

// Index that steps through `count` items every `ms`; stays on the first one under reduced motion.
export function useCycle(count: number, ms = 3500) {
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  useEffect(() => {
    if (reduce) return
    const id = setInterval(() => setI((n) => (n + 1) % count), ms)
    return () => clearInterval(id)
  }, [reduce, count, ms])
  return i
}
