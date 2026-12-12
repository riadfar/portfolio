import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { CopyEmail } from './CopyEmail'

const email = 'someone@example.com'

function stubClipboard(value: unknown) {
  Object.defineProperty(navigator, 'clipboard', { value, configurable: true })
}

afterEach(() => {
  stubClipboard(undefined)
  getSelection()?.removeAllRanges()
})

describe('CopyEmail', () => {
  it('renders a mailto link and confirms a successful copy', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    stubClipboard({ writeText })
    render(<CopyEmail email={email} />)
    expect(screen.getByRole('link', { name: email })).toHaveAttribute('href', `mailto:${email}`)
    fireEvent.click(screen.getByRole('button', { name: 'Copy email address' }))
    expect(await screen.findByText('Copied')).toBeInTheDocument()
    expect(writeText).toHaveBeenCalledWith(email)
    expect(screen.getByRole('status')).toHaveTextContent('Copied')
  })
  it('selects the email and asks for Ctrl+C when the clipboard API is missing', async () => {
    stubClipboard(undefined)
    render(<CopyEmail email={email} />)
    fireEvent.click(screen.getByRole('button', { name: 'Copy email address' }))
    expect(await screen.findByText('Press Ctrl+C')).toBeInTheDocument()
    expect(getSelection()?.toString()).toBe(email)
  })
  it('falls back to Ctrl+C when writeText rejects', async () => {
    stubClipboard({ writeText: vi.fn().mockRejectedValue(new Error('denied')) })
    render(<CopyEmail email={email} />)
    fireEvent.click(screen.getByRole('button', { name: 'Copy email address' }))
    expect(await screen.findByText('Press Ctrl+C')).toBeInTheDocument()
  })
})
