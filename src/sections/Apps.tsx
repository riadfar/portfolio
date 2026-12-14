import { ExternalLink } from 'lucide-react'
import { m, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'
import { content, type AppCase } from '../content'
import { PhoneFrame } from '../components/PhoneFrame'
import { RefactorCaseStudy } from '../components/RefactorCaseStudy'
import { Container } from '../components/ui/Container'
import { Disclosure } from '../components/ui/Disclosure'
import { SectionHeader } from '../components/ui/SectionHeader'
import { buttonClass } from '../components/ui/buttonClass'
import { SocketFlow } from '../diagrams/SocketFlow'
import { TrackingEngine } from '../diagrams/TrackingEngine'

const { apps, appsSection } = content
const [albareq, captain, wadilyCaptain, wadily] = apps

const label = 'font-mono text-xs text-muted'

// Captain apps have no public store listing; this says how they ship instead (swe.txt:57).
const NOT_ON_STORES: Partial<Record<AppCase['id'], string>> = {
  'albareq-captain': 'Internal driver app — not on public stores',
  'wadily-captain': 'Distributed as an APK to drivers',
}

export function Apps() {
  const reduce = useReducedMotion()
  const reveal = {
    initial: reduce ? false : { opacity: 0, y: 12 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '0px 0px -10% 0px' },
    transition: { duration: 0.5, ease: 'easeOut' as const },
  }
  const article = (app: AppCase, className: string, children: ReactNode) => (
    <m.article {...reveal} aria-labelledby={`app-${app.id}`} className={className}>
      {children}
    </m.article>
  )

  return (
    <section id="apps" aria-labelledby="apps-title" className="border-t border-line py-20 md:py-28">
      <Container>
        <m.div {...reveal}>
          <SectionHeader id="apps-title" kicker={appsSection.kicker} title={appsSection.title} intro={appsSection.intro} />
        </m.div>

        {/* Lead: the customer app with the most work in it, text beside its fanned phones. */}
        {article(
          albareq,
          'mt-14 grid grid-cols-1 gap-10 md:mt-16 lg:grid-12 lg:items-center',
          <>
            <div className="lg:col-span-5">
              <Head app={albareq} lead />
              <Metric app={albareq} />
              <Role app={albareq} />
              <Stack app={albareq} />
              <Availability app={albareq} />
            </div>
            <Shots app={albareq} fan className="lg:col-span-7 lg:justify-center lg:py-8" />
            <Disclosure kicker="Case study" title="The problem and how the refactor is done" className="lg:col-span-12">
              <RefactorCaseStudy problem={albareq.problem} />
            </Disclosure>
          </>,
        )}

        {/* Driver app: the diagram leads on the left, the story and a flat row of screens on the right. */}
        {article(
          captain,
          'mt-20 grid grid-cols-1 gap-10 border-t border-line pt-14 md:mt-24 lg:grid-12',
          <>
            <div className="lg:col-span-7 lg:col-start-6 lg:row-start-1">
              <Head app={captain} />
              <Metric app={captain} />
              <Role app={captain} />
              <Stack app={captain} />
              <Availability app={captain} />
              <More app={captain} className="mt-8" />
              <Shots app={captain} className="mt-10" />
            </div>
            <Figure
              className="lg:sticky lg:top-24 lg:col-span-5 lg:row-start-1 lg:self-start"
              caption="How an order command gets through"
            >
              <SocketFlow />
            </Figure>
          </>,
        )}

        {/* No screenshots by design: a compact framed block where the diagram is the picture. */}
        {article(
          wadilyCaptain,
          'mt-20 grid grid-cols-1 gap-10 border-t border-line pt-14 md:mt-24 md:rounded-xl md:border md:p-10 lg:grid-12 lg:items-center',
          <>
            <div className="lg:col-span-7">
              <Head app={wadilyCaptain} />
              <Metric app={wadilyCaptain} />
              <Role app={wadilyCaptain} />
              <Stack app={wadilyCaptain} />
              <Availability app={wadilyCaptain} />
              <More app={wadilyCaptain} className="mt-8" />
            </div>
            <div className="mx-auto w-full max-w-[420px] lg:col-span-5">
              <TrackingEngine />
            </div>
          </>,
        )}

        {/* A horizontal band: heading and number across the top, three short columns, then the strip of four screens. */}
        {article(
          wadily,
          'mt-20 border-t border-line pt-14 md:mt-24',
          <>
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <Head app={wadily} />
              </div>
              <Metric app={wadily} className="mt-0" />
            </div>
            <Role app={wadily} />
            <div className="flex flex-col gap-x-8 md:flex-row md:items-end md:justify-between">
              <Stack app={wadily} />
              <Availability app={wadily} />
            </div>
            <More app={wadily} className="mt-8" />
            <Shots app={wadily} className="mt-10 md:justify-between" />
          </>,
        )}
      </Container>
    </section>
  )
}

function Head({ app, lead = false }: { app: AppCase; lead?: boolean }) {
  return (
    <>
      <p className={label}>{app.kind === 'customer' ? 'Customer app' : 'Driver app'}</p>
      <h3
        id={`app-${app.id}`}
        className={`mt-3 font-medium leading-tight tracking-[-0.02em] ${lead ? 'text-3xl md:text-4xl' : 'text-2xl md:text-3xl'}`}
      >
        {app.name}
      </h3>
      <p className="mt-3 max-w-prose leading-relaxed text-muted">{app.tagline}</p>
    </>
  )
}

// Amber only at 28 px, which keeps it AA in the light theme too.
function Metric({ app, className = 'mt-6' }: { app: AppCase; className?: string }) {
  return (
    <p className={`flex items-baseline gap-3 ${className}`}>
      <span className="whitespace-nowrap font-mono text-[1.75rem] leading-none tabular-nums tracking-tight text-accent">
        {app.metric.value}
      </span>
      <span className="text-sm text-muted">{app.metric.label}</span>
    </p>
  )
}

// The role stays on the card; the problem and the fix wait in a dropdown for whoever wants them.
function Role({ app }: { app: AppCase }) {
  return (
    <p className="mt-6 text-[0.9375rem] leading-relaxed">
      <span className={`${label} mr-2`}>My role</span>
      {app.role}
    </p>
  )
}

function More({ app, className }: { app: AppCase; className: string }) {
  const rows = [
    ['The problem', app.problem],
    ['How I solved it', app.solution],
  ]
  return (
    <Disclosure kicker="Details" title="The problem and how I solved it" className={className}>
      <dl className="grid gap-6">
        {rows.map(([term, text]) => (
          <div key={term}>
            <dt className={label}>{term}</dt>
            <dd className="mt-2 max-w-prose text-[0.9375rem] leading-relaxed">{text}</dd>
          </div>
        ))}
      </dl>
    </Disclosure>
  )
}

function Stack({ app }: { app: AppCase }) {
  return (
    <ul aria-label="Stack" className="mt-6 flex flex-wrap gap-2">
      {app.stack.map((s) => (
        <li key={s} className="rounded-full border border-line px-2.5 py-1 font-mono text-xs text-muted">
          {s}
        </li>
      ))}
    </ul>
  )
}

// Store links for the customer apps, a plain note for the driver apps.
function Availability({ app }: { app: AppCase }) {
  if (!app.stores) return <p className={`mt-6 ${label}`}>{NOT_ON_STORES[app.id]}</p>
  const links = [
    { href: app.stores.play, text: 'Google Play', article: '' },
    { href: app.stores.appStore, text: 'App Store', article: 'the ' },
  ]
  return (
    <ul className="mt-6 flex flex-wrap gap-3">
      {links.map((l) => (
        <li key={l.text}>
          <a href={l.href} target="_blank" rel="noopener noreferrer" className={buttonClass('secondary', 'sm')}>
            {/* The spaces sit outside the hidden spans: accessible-name computation trims each element's text. */}
            <span className="sr-only">{`${app.name} on ${l.article}`.trim()}</span> {l.text}
            <ExternalLink aria-hidden className="size-3.5 text-muted" /> <span className="sr-only">(opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  )
}

// Fan: the first shot moves to the middle and sits on top, the outer two tilt 3 degrees. Static, wide screens only.
// `order` keeps the DOM (and the phone scroll row) starting with the first shot.
const FAN = [
  'lg:order-2 lg:z-10 lg:-mx-10',
  'lg:order-1 lg:-rotate-3 lg:translate-y-6',
  'lg:order-3 lg:rotate-3 lg:translate-y-6',
]

// Below md the phones scroll sideways inside the row (never the page), with the next one peeking in.
function Shots({ app, fan = false, className = '' }: { app: AppCase; fan?: boolean; className?: string }) {
  return (
    <div
      role="region"
      aria-label={`${app.name} screenshots`}
      tabIndex={0}
      className={`flex snap-x snap-mandatory gap-4 overflow-x-auto rounded-[2.25rem] md:snap-none md:overflow-visible ${className}`}
    >
      {app.shots.map((s, i) => (
        <div
          key={s.src}
          className={`w-[200px] shrink-0 snap-start md:w-auto md:min-w-0 md:max-w-[240px] md:flex-1 ${fan ? FAN[i] : ''}`}
        >
          <PhoneFrame src={s.src} alt={s.alt} />
        </div>
      ))}
    </div>
  )
}

function Figure({ caption, className, children }: { caption: string; className: string; children: ReactNode }) {
  return (
    <figure className={`md:rounded-xl md:border md:border-line md:p-8 ${className}`}>
      <div className="mx-auto max-w-[420px]">{children}</div>
      <figcaption className={`mt-5 text-center ${label}`}>{caption}</figcaption>
    </figure>
  )
}
