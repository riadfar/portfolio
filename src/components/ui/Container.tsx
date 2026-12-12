import type { ComponentProps } from 'react'

// Page width (72rem) and gutters shared by every section.
export function Container({ className = '', ...props }: ComponentProps<'div'>) {
  return <div className={`mx-auto w-full max-w-6xl px-5 md:px-8 ${className}`} {...props} />
}
