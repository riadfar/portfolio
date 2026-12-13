import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { ContactForm } from './ContactForm'

const EMAIL = 'me@example.com'

function fillAndSend() {
  fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Dana' } })
  fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'dana@example.com' } })
  fireEvent.change(screen.getByLabelText('Message'), { target: { value: 'Hello' } })
  fireEvent.click(screen.getByRole('button', { name: /Send message/ }))
}

describe('ContactForm', () => {
  afterEach(() => vi.unstubAllGlobals())

  it('posts the fields to Netlify as form "contact" and thanks the sender', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true })
    vi.stubGlobal('fetch', fetchMock)
    render(<ContactForm email={EMAIL} />)
    fillAndSend()
    expect(await screen.findByRole('status')).toHaveTextContent('on its way')
    const [url, init] = fetchMock.mock.calls[0]
    expect(url).toBe('/')
    const body = new URLSearchParams(init.body)
    expect(body.get('form-name')).toBe('contact')
    expect(body.get('email')).toBe('dana@example.com')
    expect(body.get('message')).toBe('Hello')
  })

  it('falls back to the email address when sending fails', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 500 }))
    render(<ContactForm email={EMAIL} />)
    fillAndSend()
    expect(await screen.findByRole('alert')).toHaveTextContent(EMAIL)
  })
})
