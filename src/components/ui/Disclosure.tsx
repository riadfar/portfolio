import { ChevronDown } from 'lucide-react'
import type { ReactNode } from 'react'

// Closed by default so the cards stay short; native <details> needs no script and works with a keyboard.
export function Disclosure({
  kicker,
  title,
  className = '',
  children,
}: {
  kicker: string
  title: string
  className?: string
  children: ReactNode
}) {
  return (
    <details className={`group/more rounded-xl border border-line ${className}`}>
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-5 py-4 transition-colors hover:bg-surface md:px-6 [&::-webkit-details-marker]:hidden">
        <span>
          <span className="font-mono text-xs text-muted">{kicker}</span>
          <span className="mt-1 block font-medium">{title}</span>
        </span>
        <ChevronDown
          aria-hidden
          className="size-5 shrink-0 text-muted transition-transform duration-200 group-open/more:rotate-180"
        />
      </summary>
      <div className="border-t border-line px-5 py-6 md:px-6 md:py-8">{children}</div>
    </details>
  )
}
