import { LazyMotion, m, useReducedMotion } from 'motion/react'
import { content } from '../content'
import { Container } from '../components/ui/Container'
import { SectionHeader } from '../components/ui/SectionHeader'
import { LENSES, type Lens } from '../lib/lens'
import { useReveal } from '../lib/useReveal'

const loadDomMax = () => import('../lib/domMax').then((r) => r.default)

export function HowIWork({ lens }: { lens: Lens }) {
  const reveal = useReveal()
  const reduce = useReducedMotion()
  const order = [lens, ...LENSES.filter((l) => l !== lens)]

  return (
    <section id="how" aria-labelledby="how-title" className="border-t border-line py-20 md:py-28">
      <Container>
        <m.div {...reveal}>
          <SectionHeader
            id="how-title"
            kicker="How I work"
            title="Engineering, product, quality"
            intro="One list per view. The view you picked comes first."
          />
        </m.div>

        <m.div {...reveal} className="mt-12 md:mt-16">
          <LazyMotion features={loadDomMax}>
            <ul className="grid gap-12 lg:grid-cols-3 lg:gap-10">
              {order.map((l) => {
                const current = l === lens
                const { title, points } = content.howIWork[l]
                return (
                  <m.li
                    key={l}
                    layout={reduce ? false : 'position'}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                    data-current={current}
                    className={`border-t pt-6 ${current ? 'border-t-2 border-accent' : 'border-line'}`}
                  >
                    <p className="flex items-center justify-between gap-3 font-mono text-xs text-muted">
                      {content.hero.byLens[l].label}
                      {current && <span className="rounded-full border border-line px-2 py-0.5">Your view</span>}
                    </p>
                    <h3 className={`mt-3 text-xl font-medium tracking-[-0.01em] ${current ? 'text-fg' : 'text-fg/80'}`}>{title}</h3>
                    <ul className="mt-5 grid gap-3">
                      {points.map((p) => (
                        <li key={p} className="text-[0.9375rem] leading-relaxed text-muted">
                          {p}
                        </li>
                      ))}
                    </ul>
                  </m.li>
                )
              })}
            </ul>
          </LazyMotion>
        </m.div>
      </Container>
    </section>
  )
}
