import { Check, Copy } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Button } from './ui/Button'

const isMac = () => /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)

export function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState('')
  const link = useRef<HTMLAnchorElement>(null)
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])

  function show(text: string, ms: number) {
    setStatus(text)
    clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setStatus(''), ms)
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(email) // throws if the API is missing, rejects if denied
      show('Copied', 2000)
    } catch {
      const range = document.createRange()
      range.selectNodeContents(link.current!)
      getSelection()?.removeAllRanges()
      getSelection()?.addRange(range)
      show(`Press ${isMac() ? '⌘C' : 'Ctrl+C'}`, 4000)
    }
  }

  return (
    <span className="inline-flex items-center gap-1.5">
      <a
        ref={link}
        href={`mailto:${email}`}
        className="rounded-sm font-mono text-sm text-muted underline-offset-4 transition-colors hover:text-fg hover:underline"
      >
        {email}
      </a>
      <Button variant="ghost" size="icon" aria-label="Copy email address" onClick={copy}>
        {status === 'Copied' ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
      </Button>
      <span role="status" aria-live="polite" className="min-w-[6ch] font-mono text-xs text-muted">
        {status}
      </span>
    </span>
  )
}
