import { ArrowDown, Download } from 'lucide-react'
import { m, useReducedMotion } from 'motion/react'
import { content } from '../content'
import { LENSES, type Lens } from '../lib/lens'
import { CopyEmail } from './CopyEmail'
import { LensToggle } from './LensToggle'
import { ProofStrip } from './ProofStrip'
import { DeskSetup } from './setup/DeskSetup'
import { buttonClass } from './ui/buttonClass'
import { Container } from './ui/Container'

type Props = { lens: Lens; onLensChange: (l: Lens) => void }

const { person, hero, cvs, proof } = content

export function Hero({ lens, onLensChange }: Props) {
  const reduce = useReducedMotion()
  const cv = cvs.find((c) => c.lens === lens) ?? cvs[0]
  // The headline is the LCP element, so it never starts transparent; the blocks around it rise in.
  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 8 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, ease: 'easeOut' as const, delay },
  })

  return (
    <section aria-labelledby="hero-title" className="relative isolate">
      {/* The glow drifts inside its own clipped box, so it never adds a horizontal scrollbar. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="hero-glow absolute inset-0" />
      </div>
      <div aria-hidden="true" className="bg-hairlines pointer-events-none absolute inset-0 -z-10" />
      <Container className="pb-16 pt-12 md:pb-24 md:pt-20">
        <div className="lg:grid-12 lg:items-center">
          <div className="lg:col-span-7">
            <m.p {...rise(0)} className="flex items-center gap-3 font-mono text-[0.8125rem] text-muted">
              <span aria-hidden="true" className="hidden h-px w-6 bg-muted/60 sm:block" />
              {[person.role, person.location, person.availability].join(' · ')}
            </m.p>

            <h1
              id="hero-title"
              className="mt-6 text-[clamp(2.5rem,5.5vw,4.75rem)] font-medium leading-[1.03] tracking-[-0.035em] text-balance lg:text-[clamp(2.75rem,4vw,3.75rem)]"
            >
              {hero.headline.before}
              <span className="font-serif text-[1.08em] font-normal italic tracking-[-0.01em]">{hero.headline.accent}</span>
              {hero.headline.after}
            </h1>

            {/* All three summaries share one grid cell so the tallest sets the height and a lens change never shifts the page. */}
            <m.div {...rise(0.08)} className="mt-6 grid md:max-w-[44rem]">
              {LENSES.map((l) => (
                <p
                  key={l}
                  aria-hidden={l !== lens}
                  className={`col-start-1 row-start-1 text-base leading-relaxed text-muted sm:text-lg transition-[opacity,visibility] duration-300 ease-out md:text-xl md:leading-relaxed ${
                    l === lens ? 'visible opacity-100' : 'invisible opacity-0'
                  }`}
                >
                  {hero.byLens[l].summary}
                </p>
              ))}
            </m.div>

            <m.div {...rise(0.16)} className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-4">
              {/* Leads to work a visitor can check on the stores; a plain anchor, no JS. */}
              <a href="#apps" className={buttonClass('primary')}>
                See my work
                <ArrowDown aria-hidden className="size-4" />
              </a>
              <a href={cv.file} download data-goatcounter-click={`cv-${cv.lens}`} className={buttonClass('secondary')}>
                <Download aria-hidden className="size-4 text-muted" />
                Download CV<span className="sr-only"> ({cv.label}, PDF)</span>
              </a>
              <CopyEmail email={person.email} />
            </m.div>
          </div>

          {/* Decorative, wide screens only: on phones the copy and the proof strip carry the hero. */}
          <m.div {...rise(0.2)} aria-hidden="true" className="hidden lg:col-span-5 lg:block">
            <DeskSetup />
          </m.div>
        </div>

        <m.div {...rise(0.24)} className="mt-12 md:mt-14">
          <LensToggle value={lens} onChange={onLensChange} />
          <div className="mt-5">
            <ProofStrip items={proof} lens={lens} />
          </div>
        </m.div>
      </Container>
    </section>
  )
}
