import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('App', () => {
  it('renders the sections in order', () => {
    render(<App />)
    const ids = Array.from(document.querySelectorAll('main section[id]')).map((s) => s.id)
    expect(ids).toEqual(['menutek', 'apps', 'how', 'experience', 'projects', 'skills', 'about', 'contact'])
  })

  it('every header nav link has a target', () => {
    render(<App />)
    const hrefs = screen.getAllByRole('link').map((a) => a.getAttribute('href')!).filter((h) => h.startsWith('#') && h.length > 1)
    for (const h of ['#menutek', '#experience', '#projects', '#about', '#contact']) expect(hrefs).toContain(h)
    for (const h of new Set(hrefs)) expect(document.getElementById(h.slice(1)), h).not.toBeNull()
  })
})
