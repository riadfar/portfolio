import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('App', () => {
  it('renders the sections in order', () => {
    render(<App />)
    const ids = Array.from(document.querySelectorAll('main section[id]')).map((s) => s.id)
    expect(ids).toEqual(['apps', 'menutek', 'how', 'experience', 'projects', 'skills', 'about', 'contact'])
  })

  it('every header nav link has a target', () => {
    render(<App />)
    const hrefs = screen.getAllByRole('link').map((a) => a.getAttribute('href')!).filter((h) => h.startsWith('#') && h.length > 1)
    for (const h of ['#experience', '#projects', '#about', '#contact']) expect(hrefs).toContain(h)
    // Scoped to the nav: the hero's "See my work" link also points at #apps.
    const nav = screen.getAllByRole('navigation', { name: 'Primary', hidden: true })[0]
    expect(within(nav).getByRole('link', { name: 'Work', hidden: true })).toHaveAttribute('href', '#apps')
    for (const h of new Set(hrefs)) expect(document.getElementById(h.slice(1)), h).not.toBeNull()
  })
})
