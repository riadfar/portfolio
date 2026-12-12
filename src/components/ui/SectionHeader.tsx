import type { ReactNode } from 'react'

type Props = { id: string; kicker: string; title: ReactNode; intro?: string }

// Shared section heading. `id` goes on the <h2> so the section can be aria-labelledby it.
export function SectionHeader({ id, kicker, title, intro }: Props) {
  return (
    <header className="max-w-3xl">
      <p className="flex items-center gap-3 font-mono text-[0.8125rem] text-muted">
        <span aria-hidden="true" className="hidden h-px w-6 bg-muted/60 sm:block" />
        {kicker}
      </p>
      <h2
        id={id}
        className="mt-4 text-[clamp(2.25rem,4.5vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.03em] text-balance"
      >
        {title}
      </h2>
      {intro && <p className="mt-5 text-base leading-relaxed text-muted md:text-lg">{intro}</p>}
    </header>
  )
}
