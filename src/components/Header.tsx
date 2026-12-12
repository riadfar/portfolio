import { Moon, Sun } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { Lens } from '../lib/lens'
import { applyTheme, type Theme } from '../lib/theme'
import { CvMenu } from './CvMenu'
import { Button } from './ui/Button'
import { Container } from './ui/Container'

const NAV = [
  ['Work', '#menutek'],
  ['Experience', '#experience'],
  ['Projects', '#projects'],
  ['About', '#about'],
  ['Contact', '#contact'],
] as const

export function Header({ lens }: { lens: Lens }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [theme, setTheme] = useState<Theme>(() => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'))
  const menuButton = useRef<HTMLButtonElement>(null)
  const nextTheme = theme === 'dark' ? 'light' : 'dark'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      onKeyDown={(e) => {
        if (e.key === 'Escape' && menuOpen) {
          setMenuOpen(false)
          menuButton.current?.focus()
        }
      }}
      className={`sticky top-0 z-40 border-b bg-bg/85 backdrop-blur-md transition-colors duration-200 ${
        scrolled || menuOpen ? 'border-line' : 'border-transparent'
      }`}
    >
      <Container className="flex h-14 items-center gap-8">
        <a
          href="#"
          aria-label="Riad Al Farhan, back to top"
          className="grid size-8 place-items-center rounded-md border border-line font-mono text-xs font-semibold tracking-tight transition-colors hover:bg-surface"
        >
          RA
        </a>
        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex gap-7 text-sm">
            {NAV.map(([label, href]) => (
              <li key={href}>
                <a href={href} className="text-muted transition-colors hover:text-fg">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-1.5">
          <Button
            variant="ghost"
            size="icon"
            aria-label={`Switch to ${nextTheme} theme`}
            onClick={() => {
              applyTheme(nextTheme)
              setTheme(nextTheme)
            }}
          >
            {theme === 'dark' ? <Sun aria-hidden className="size-4" /> : <Moon aria-hidden className="size-4" />}
          </Button>
          <CvMenu lens={lens} />
          <Button
            ref={menuButton}
            variant="ghost"
            size="sm"
            className="md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((o) => !o)}
          >
            Menu
          </Button>
        </div>
      </Container>
      <nav id="mobile-nav" aria-label="Primary" hidden={!menuOpen} className="absolute inset-x-0 top-full border-b border-line bg-bg md:hidden">
        <Container>
          <ul className="divide-y divide-line">
            {NAV.map(([label, href]) => (
              <li key={href}>
                <a href={href} onClick={() => setMenuOpen(false)} className="block py-3.5 text-base text-fg">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </nav>
    </header>
  )
}
