import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { content } from '../content'
import { Contact } from './Contact'

const { person } = content
const cvLinks = () => Array.from(document.querySelectorAll<HTMLAnchorElement>('a[download]'))

describe('Contact', () => {
  it('has a mailto link', () => {
    render(<Contact lens="engineering" />)
    expect(screen.getByRole('link', { name: person.email })).toHaveAttribute('href', `mailto:${person.email}`)
  })

  it('links LinkedIn and GitHub in a new tab, visible label first', () => {
    render(<Contact lens="engineering" />)
    for (const [name, href] of [
      ['LinkedIn', person.linkedin],
      ['GitHub', person.github],
    ]) {
      const link = screen.getByRole('link', { name: new RegExp(`^${name}.*opens in a new tab`) })
      expect(link).toHaveAttribute('href', href)
      expect(link).toHaveAttribute('target', '_blank')
      expect(link.getAttribute('rel')).toContain('noopener')
    }
  })

  it('offers three CV downloads, the current lens first and recommended', () => {
    render(<Contact lens="quality" />)
    const links = cvLinks()
    expect(links).toHaveLength(3)
    expect(links[0]).toHaveAttribute('href', content.cvs.find((c) => c.lens === 'quality')!.file)
    expect(links[0]).toHaveTextContent('Recommended for this view')
    expect(screen.getAllByText('Recommended for this view')).toHaveLength(1)
  })

  it('shows no phone number', () => {
    render(<Contact lens="engineering" />)
    expect(document.body.textContent).not.toMatch(/\+?963|09\d{8}|\b9\d{8}\b/)
  })
})
