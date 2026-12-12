import { m, useInView, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import type { ProofItem } from '../content'
import { parseCount } from '../lib/count'
import type { Lens } from '../lib/lens'

type Props = { items: ProofItem[]; lens: Lens }

export function ProofStrip({ items, lens }: Props) {
  return (
    <ul className="-mx-4 grid grid-cols-2 gap-px overflow-hidden border-y border-line bg-line sm:grid-cols-3 lg:grid-cols-6">
      {items.map((item) => {
        const on = item.lens.includes(lens)
        return (
          <li key={item.label} data-emphasis={on} className="flex flex-col gap-2 bg-bg px-4 py-5">
            <span
              className={`whitespace-nowrap font-mono text-2xl leading-none tabular-nums tracking-tight transition-colors duration-300 md:text-[1.75rem] lg:text-2xl ${
                on ? 'text-accent' : 'text-fg/45'
              }`}
            >
              <CountUp value={item.value} />
            </span>
            <span className={`text-sm leading-snug transition-colors duration-300 ${on ? 'text-fg' : 'text-muted'}`}>
              {item.label}
            </span>
          </li>
        )
      })}
    </ul>
  )
}

// Counts the leading number up once, on first view, then shows the exact content string.
function CountUp({ value }: { value: string }) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const count = reduce ? null : parseCount(value)
  const [shown, setShown] = useState(count ? `${count.prefix}0${count.suffix}` : value)

  useEffect(() => {
    if (!inView || !count) return
    const start = performance.now()
    let frame = requestAnimationFrame(function tick(now) {
      const t = Math.min((now - start) / 1100, 1)
      if (t === 1) return setShown(value)
      const v = Math.round(count.target * (1 - (1 - t) ** 4)) // ease-out quart
      setShown(`${count.prefix}${v.toLocaleString('en-US')}${count.suffix}`)
      frame = requestAnimationFrame(tick)
    })
    return () => cancelAnimationFrame(frame)
  }, [inView]) // eslint-disable-line react-hooks/exhaustive-deps -- runs once, when first in view

  if (reduce || shown === value)
    return (
      <m.span ref={ref} initial={reduce || count ? false : { opacity: 0 }} animate={inView ? { opacity: 1 } : undefined} transition={{ duration: 0.5 }}>
        {value}
      </m.span>
    )
  return (
    <span ref={ref}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">{shown}</span>
    </span>
  )
}
