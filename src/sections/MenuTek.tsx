import { Lock } from 'lucide-react'
import { m, useReducedMotion } from 'motion/react'
import { content, type Image } from '../content'
import { VideoEmbed } from '../components/VideoEmbed'
import { Container } from '../components/ui/Container'
import { SectionHeader } from '../components/ui/SectionHeader'

const { menutek } = content
const still = (name: string) => menutek.stills.find((s) => s.src.includes(name))!

const label = 'font-mono text-xs text-muted'

export function MenuTek() {
  const reduce = useReducedMotion()
  const reveal = {
    initial: reduce ? false : { opacity: 0, y: 12 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '0px 0px -10% 0px' },
    transition: { duration: 0.5, ease: 'easeOut' as const },
  }

  return (
    <section id="menutek" aria-labelledby="menutek-title" className="border-t border-line py-20 md:py-28">
      <Container>
        <m.div {...reveal}>
          <SectionHeader id="menutek-title" kicker="Current project" title={menutek.name} />
          <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 font-mono text-xs text-muted">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-muted" />
            {menutek.status}
          </p>
        </m.div>

        {/* The demo leads; what it is and who built it sit beside it on wide screens. */}
        <m.div {...reveal} className="mt-10 grid gap-10 md:mt-12 lg:grid-12">
          <div className="lg:col-span-8">
            <VideoEmbed
              embedUrl={menutek.video.embed}
              viewUrl={menutek.video.view}
              poster={{ ...still('tablet'), width: 1400, height: 875 }}
              title={`${menutek.name} demo video`}
              durationLabel={menutek.video.durationLabel}
            />
          </div>

          <div className="grid content-start gap-8 md:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
            <div>
              <h3 className={label}>What it is</h3>
              <p className="mt-2 leading-relaxed">{menutek.what}</p>
            </div>
            <div>
              <h3 className={label}>My role</h3>
              <p className="mt-2 leading-relaxed">{menutek.role}</p>
              <p className="mt-2 font-mono text-[0.8125rem] text-muted">
                {menutek.org} · {menutek.period}
              </p>
              <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-2.5 py-1 font-mono text-xs">
                  <Lock aria-hidden className="size-3" />
                  Private codebase
                </span>
                The demo video is public.
              </p>
            </div>
            <div>
              <h3 className={label}>Stack</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {menutek.stack.map((s) => (
                  <li key={s} className="rounded-full border border-line px-2.5 py-1 font-mono text-xs text-muted">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </m.div>

        {/* Same hairline-divided row as the hero proof strip, static values. */}
        <m.ul
          {...reveal}
          className="-mx-4 mt-14 grid grid-cols-2 gap-px overflow-hidden border-y border-line bg-line sm:grid-cols-3 lg:grid-cols-6"
        >
          {menutek.numbers.map((n) => (
            <li key={n.label} className="flex flex-col gap-2 bg-bg px-4 py-5">
              <span className="whitespace-nowrap font-mono text-2xl leading-none tabular-nums tracking-tight text-accent">
                {n.value}
              </span>
              <span className="text-sm leading-snug text-fg">{n.label}</span>
            </li>
          ))}
        </m.ul>

        <m.div {...reveal} className="mt-16 lg:grid-12">
          <h3 className={`${label} lg:col-span-3`}>What I built</h3>
          <ul className="mt-4 grid gap-x-8 md:grid-cols-2 lg:col-span-9 lg:mt-0">
            {menutek.built.map((b) => (
              <li key={b} className="border-t border-line py-4 text-[0.9375rem] leading-relaxed">
                {b}
              </li>
            ))}
          </ul>
        </m.div>

        {/* Asymmetric stills: the dashboard leads, the phone overlaps its corner on wide screens, the grid sits beside. */}
        <m.div {...reveal} className="mt-16 grid gap-8 md:mt-20 lg:grid-12 lg:pb-12">
          <div className="relative lg:col-span-8">
            <Still img={still('dashboard')} width={1400} height={875} />
            <div className="mx-auto mt-8 max-w-[220px] rounded-[2rem] border border-line bg-bg p-1.5 lg:absolute lg:-bottom-12 lg:-right-10 lg:mt-0 lg:w-[17%] lg:max-w-none lg:rounded-[1.5rem] lg:p-1">
              <Still img={still('phone')} width={390} height={844} className="rounded-[1.6rem] lg:rounded-[1.25rem]" />
            </div>
          </div>
          <div className="lg:col-span-4">
            <Still img={still('grid')} width={1400} height={875} />
          </div>
        </m.div>
      </Container>
    </section>
  )
}

function Still({ img, width, height, className = 'rounded-md' }: { img: Image; width: number; height: number; className?: string }) {
  return (
    <img
      src={img.src}
      alt={img.alt}
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
      className={`block h-auto w-full border border-line ${className}`}
    />
  )
}
