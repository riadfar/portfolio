import { useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'

type Token = [text: string, kind?: 'kw' | 'str']

// An illustrative Bloc test (not copied from a client repo); the result line uses the real Al Bareq count.
const CODE: Token[][] = [
  [['blocTest', 'kw'], ['<OrderBloc, OrderState>(']],
  [['  '], ["'captain accepts an order'", 'str'], [',']],
  [['  build: () => OrderBloc(socket),']],
  [['  act: (b) => b.add(Accept(42)),']],
  [['  expect: () => [']],
  [['    '], ['const', 'kw'], [' OrderState.loading(),']],
  [['    '], ['const', 'kw'], [' OrderState.accepted(42),']],
  [['  ],']],
  [[');']],
]
const LENGTHS = CODE.map((line) => line.reduce((n, [t]) => n + t.length, 0))
const STARTS = LENGTHS.map((_, i) => LENGTHS.slice(0, i).reduce((a, b) => a + b, 0))
const TOTAL = LENGTHS.reduce((a, b) => a + b, 0)
const HOLD = 120 // ticks (~4s) showing the passing run before the loop restarts
const COLOR = { kw: 'text-accent', str: 'text-muted' } as const

// Types the test out, shows the passing run, holds, then starts again. Reduced motion: the finished state, still.
export function CodeScreen() {
  const reduce = useReducedMotion()
  const [typed, setTyped] = useState(reduce ? TOTAL : 0)

  useEffect(() => {
    if (reduce) return setTyped(TOTAL)
    const id = setInterval(() => setTyped((n) => (n >= TOTAL + HOLD ? 0 : n + 1)), 34)
    return () => clearInterval(id)
  }, [reduce])

  const done = typed >= TOTAL
  const cursorLine = STARTS.findLastIndex((s) => typed >= s)

  return (
    <div className="flex h-full flex-col bg-bg font-mono text-[clamp(0.5rem,0.85vw,0.6875rem)] leading-[1.5]">
      <div className="flex items-center gap-1.5 border-b border-line px-3 py-1.5">
        {[0, 1, 2].map((i) => (
          <span key={i} className="size-1.5 rounded-full bg-line" />
        ))}
        <span className="ml-2 text-muted">order_bloc_test.dart</span>
      </div>
      <div className="flex-1 overflow-hidden px-3 py-2 text-fg/90">
        {CODE.map((line, li) => {
          if (typed < STARTS[li]) return null
          let budget = typed - STARTS[li]
          return (
            <div key={li} className="whitespace-pre">
              <span className="mr-3 inline-block w-3 text-right text-muted/50">{li + 1}</span>
              {line.map(([text, kind], pi) => {
                const shown = text.slice(0, Math.max(0, budget))
                budget -= text.length
                return (
                  shown && (
                    <span key={pi} className={kind && COLOR[kind]}>
                      {shown}
                    </span>
                  )
                )
              })}
              {!done && li === cursorLine && (
                <span className="ml-px inline-block h-[1.1em] w-[0.5em] translate-y-[0.2em] bg-accent/80" />
              )}
            </div>
          )
        })}
      </div>
      <div className={`border-t border-line px-3 py-1.5 transition-opacity duration-300 ${done ? 'opacity-100' : 'opacity-0'}`}>
        <span className="text-muted">$ flutter test</span>
        <span className="ml-3 text-accent">✓ 1,471 tests passed</span>
      </div>
    </div>
  )
}
