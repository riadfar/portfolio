// Every figure and technique here is from the CV sources (swe.txt / po.md, Al Bareq bullets); nothing is estimated.
const NUMBERS = [
  { value: '~50K', label: 'lines of legacy code' },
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

// The body of the Al Bareq dropdown: the problem, then how the refactor is done.
// 94 → 1,471 is left out here because the card shows it right above.
export function RefactorCaseStudy({ problem }: { problem: string }) {
  return (
    <div className="grid gap-10 lg:grid-12">
      <div className="lg:col-span-12">
        <p className={label}>The problem</p>
        <p className="mt-2 max-w-prose text-[0.9375rem] leading-relaxed">{problem}</p>
      </div>
      <dl className="grid grid-cols-2 gap-4 lg:col-span-12 lg:max-w-xl">
        {NUMBERS.map((n) => (
          <div key={n.label} className="border-l border-line pl-4">
            <dt className="sr-only">{n.label}</dt>
            <dd className="font-mono text-xl tabular-nums tracking-tight text-accent sm:text-2xl md:text-[1.75rem]">{n.value}</dd>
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
  )
}
