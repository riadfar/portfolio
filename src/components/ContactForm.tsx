import { Send } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { buttonClass } from './ui/buttonClass'

type Status = 'idle' | 'sending' | 'sent' | 'error'

// Netlify Forms: the build finds the static twin of this form in index.html; here it is posted with fetch
// so the page never reloads. The hidden bot-field is the honeypot Netlify drops spam on.
export function ContactForm({ email }: { email: string }) {
  const [status, setStatus] = useState<Status>('idle')

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    setStatus('sending')
    try {
      const body = new URLSearchParams(new FormData(form) as unknown as Record<string, string>)
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      })
      if (!res.ok) throw new Error(String(res.status))
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <p role="status" className="rounded-lg border border-line bg-surface px-5 py-4 text-[0.9375rem]">
        Thanks, your message is on its way. I will reply from {email}.
      </p>
    )
  }

  const field =
    'mt-2 block w-full rounded-md border border-line bg-surface px-3.5 py-2.5 text-[0.9375rem] text-fg placeholder:text-muted/70 transition-colors focus:border-muted focus:outline-none focus-visible:outline-2 focus-visible:outline-accent'
  const label = 'font-mono text-xs text-muted'

  return (
    <form name="contact" method="POST" onSubmit={submit} className="grid gap-5">
      <input type="hidden" name="form-name" value="contact" />
      <p hidden>
        <label>
          Leave this empty: <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className={label}>
          Name
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className={label}>
          Email
          <input name="email" type="email" required autoComplete="email" className={field} />
        </label>
      </div>
      <label className={label}>
        Message
        <textarea
          name="message"
          required
          rows={5}
          placeholder="A role, a project, or a question."
          className={`${field} resize-y`}
        />
      </label>
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={status === 'sending'} className={`${buttonClass('primary')} disabled:opacity-60`}>
          {status === 'sending' ? 'Sending…' : 'Send message'}
          <Send aria-hidden className="size-4" />
        </button>
        {status === 'error' && (
          <p role="alert" className="text-sm text-muted">
            It didn&rsquo;t send. Email me at{' '}
            <a href={`mailto:${email}`} className="text-fg underline underline-offset-4">
              {email}
            </a>
            .
          </p>
        )}
      </div>
    </form>
  )
}
