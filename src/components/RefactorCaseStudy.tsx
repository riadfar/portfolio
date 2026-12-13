import { ChevronDown } from 'lucide-react'

// Every figure and technique here is from the CV sources (swe.txt / po.md, Al Bareq bullets); nothing is estimated.
const NUMBERS = [
  { value: '~50K', label: 'lines of legacy code' },
  { value: '94 → 1,471', label: 'passing tests' },
  { value: '~30 → ~110', label: 'FPS on heavy screens' },
]

const LAYERS = [
  { name: 'Presentation', parts: 'Widgets · Bloc' },
  { name: 'Domain', parts: 'Use cases · Entities' },
  { name: 'Data', parts: 'Repositories · API and local sources' },
]

const STEPS = [
  {
    title: 'Tests as the safety net',
    text: 'Grow the suite from 94 to 1,471 passing tests, so the features 5K+ users rely on are protected against regressions while the code underneath changes.',
  },
  {
    title: 'Clean Architecture with Bloc',
    text: 'Split the app into presentation, domain and data layers, with Bloc holding the screen state, so each part can be changed and tested on its own.',
  },
  {
    title: 'Profile, then fix the slow screens',
    text: 'Find the cost with Flutter DevTools, isolate repaints with RepaintBoundary and optimize image decoding: heavy screens went from ~30 to ~110 FPS.',
  },
]

const label = 'font-mono text-xs text-muted'

// Closed by default so the Apps section stays short; native <details> needs no script and works with a keyboard.
export function RefactorCaseStudy() {
  return (
    <details className="group/case mt-12 rounded-xl border border-line md:mt-14">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-5 py-4 transition-colors hover:bg-surface md:px-8 [&::-webkit-details-marker]:hidden">
        <span>
          <span className={label}>Case study</span>
          <span className="mt-1 block font-medium">How the Al Bareq refactor is done</span>
        </span>
        <ChevronDown
          aria-hidden
          className="size-5 shrink-0 text-muted transition-transform duration-200 group-open/case:rotate-180"
        />
      </summary>

      <div className="grid gap-10 border-t border-line px-5 py-8 md:px-8 md:py-10 lg:grid-12">
        <dl className="grid grid-cols-3 gap-4 lg:col-span-12">
          {NUMBERS.map((n) => (
            <div key={n.label} className="border-l border-line pl-4">
              <dt className="sr-only">{n.label}</dt>
              <dd className="font-mono text-xl tabular-nums tracking-tight text-accent sm:text-2xl md:text-[1.75rem]">
                {n.value}
              </dd>
              <dd className="mt-1 text-sm text-muted">{n.label}</dd>
            </div>
          ))}
        </dl>

        <figure className="lg:col-span-5">
          <figcaption className={label}>Target architecture</figcaption>
          <ol className="mt-4 grid gap-2">
            {LAYERS.map((l, i) => (
              <li key={l.name}>
                <div className="rounded-lg border border-line bg-surface px-4 py-3">
                  <p className="font-medium">{l.name}</p>
                  <p className="mt-0.5 font-mono text-xs text-muted">{l.parts}</p>
                </div>
                {i < LAYERS.length - 1 && <span aria-hidden="true" className="mx-auto block h-4 w-px bg-muted/50" />}
              </li>
            ))}
          </ol>
        </figure>

        <ol className="grid gap-6 lg:col-span-7">
          {STEPS.map((s, i) => (
            <li key={s.title} className="grid grid-cols-[auto_1fr] gap-x-4">
              <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h4 className="font-medium">{s.title}</h4>
                <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-muted">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </details>
  )
}
