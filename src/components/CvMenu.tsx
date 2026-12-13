import { ChevronDown } from 'lucide-react'
import { type KeyboardEvent, useEffect, useId, useRef, useState } from 'react'
import { content } from '../content'
import type { Lens } from '../lib/lens'
import { Button } from './ui/Button'

export function CvMenu({ lens }: { lens: Lens }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  const root = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const focusFirst = useRef(false)
  const cvs = [...content.cvs].sort((a, b) => Number(b.lens === lens) - Number(a.lens === lens))

  useEffect(() => {
    if (!open) return
    if (focusFirst.current) root.current?.querySelector('a')?.focus()
    focusFirst.current = false
    const onPointerDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [open])

  function onKeyDown(e: KeyboardEvent) {
    if (e.key === 'Escape' && open) {
      setOpen(false)
      button.current?.focus()
    } else if (e.key === 'ArrowDown' && e.target === button.current) {
      e.preventDefault()
      focusFirst.current = true
      if (open) root.current?.querySelector('a')?.focus()
      else setOpen(true)
    }
  }

  return (
    <div
      ref={root}
      className="relative"
      onKeyDown={onKeyDown}
      onBlur={(e) => {
        if (!root.current?.contains(e.relatedTarget)) setOpen(false)
      }}
    >
      <Button ref={button} size="sm" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}>
        Download CV
        <ChevronDown aria-hidden className={`size-3.5 text-muted transition-transform ${open ? 'rotate-180' : ''}`} />
      </Button>
      <ul id={id} hidden={!open} className="absolute right-0 top-full z-10 mt-2 w-72 rounded-lg border border-line bg-bg p-1">
        {cvs.map((cv) => (
          <li key={cv.file}>
            <a
              href={cv.file}
              download
              data-goatcounter-click={`cv-${cv.lens}`}
              onClick={() => setOpen(false)}
              className="block rounded-md px-3 py-2.5 text-sm text-fg transition-colors hover:bg-surface"
            >
              {cv.label} CV (PDF)
              {cv.lens === lens && (
                <span className="mt-0.5 block font-mono text-xs text-muted">
                  <span className="sr-only">, </span>Recommended for this view
                </span>
              )}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
