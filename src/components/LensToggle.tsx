import { type KeyboardEvent, useRef } from 'react'
import { content } from '../content'
import { LENSES, type Lens } from '../lib/lens'

type Props = { value: Lens; onChange: (l: Lens) => void }

export function LensToggle({ value, onChange }: Props) {
  const refs = useRef<(HTMLButtonElement | null)[]>([])

  function onKeyDown(e: KeyboardEvent) {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!step) return
    e.preventDefault()
    const i = (LENSES.indexOf(value) + step + LENSES.length) % LENSES.length
    onChange(LENSES[i])
    refs.current[i]?.focus()
  }

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <span className="font-mono text-xs text-muted" aria-hidden="true">
        View as
      </span>
      <div role="group" aria-label="View as" onKeyDown={onKeyDown} className="inline-flex rounded-lg border border-line p-1">
        {LENSES.map((l, i) => {
          const on = l === value
          return (
            <button
              key={l}
              ref={(el) => {
                refs.current[i] = el
              }}
              type="button"
              aria-pressed={on}
              tabIndex={on ? 0 : -1}
              onClick={() => onChange(l)}
              className={`h-8 rounded-md border px-3 text-sm transition-colors duration-150 ${
                on ? 'border-muted/65 bg-surface font-medium text-fg' : 'border-transparent text-muted hover:text-fg'
              }`}
            >
              {content.hero.byLens[l].label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
