import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { content } from '../content'
import { Apps } from './Apps'

const { apps } = content
const article = (name: string) => screen.getByRole('article', { name })

describe('Apps', () => {
  it('renders a section with id "apps" labelled by its heading', () => {
    render(<Apps />)
    const section = screen.getByRole('region', { name: content.appsSection.title })
    expect(section).toHaveAttribute('id', 'apps')
    expect(screen.getByRole('heading', { level: 2 })).toHaveAttribute('id', section.getAttribute('aria-labelledby'))
  })

  it('renders four articles in content order, each labelled by its h3', () => {
    render(<Apps />)
    const articles = screen.getAllByRole('article')
    expect(articles.map((a) => within(a).getByRole('heading', { level: 3 }).textContent)).toEqual(apps.map((a) => a.name))
    for (const app of apps) expect(article(app.name)).toBeInTheDocument()
  })

  it('renders every metric value and every screenshot', () => {
    render(<Apps />)
    for (const app of apps) {
      expect(within(article(app.name)).getByText(app.metric.value)).toBeInTheDocument()
      for (const s of app.shots) expect(screen.getByAltText(s.alt)).toHaveAttribute('src', s.src)
    }
  })

  it('links customer apps to their store pages in a new tab', () => {
    render(<Apps />)
    for (const app of apps.filter((a) => a.stores)) {
      const play = screen.getByRole('link', { name: new RegExp(`^${app.name} on Google Play`) })
      const ios = screen.getByRole('link', { name: new RegExp(`^${app.name} on the App Store`) })
      expect(play).toHaveAttribute('href', app.stores!.play)
      expect(ios).toHaveAttribute('href', app.stores!.appStore)
      for (const link of [play, ios]) {
        expect(link).toHaveAttribute('target', '_blank')
        expect(link.getAttribute('rel')).toContain('noopener')
        expect(link).toHaveAccessibleName(/opens in a new tab/)
      }
    }
  })

  it('captain apps have no store links', () => {
    render(<Apps />)
    for (const app of apps.filter((a) => a.kind === 'captain')) {
      expect(within(article(app.name)).queryAllByRole('link')).toHaveLength(0)
    }
  })

  it('Wadily Captain shows the tracking diagram instead of screenshots', () => {
    render(<Apps />)
    const el = article('Wadily Captain')
    expect(el.querySelectorAll('img')).toHaveLength(0)
    expect(within(el).getByRole('img', { name: /tracking/i })).toBeInstanceOf(SVGSVGElement)
  })

  it('Al Bareq Captain shows the Socket.IO diagram', () => {
    render(<Apps />)
    expect(within(article('Al Bareq Captain')).getByRole('img', { name: /Socket\.IO/ })).toBeInstanceOf(SVGSVGElement)
  })
  it('keeps the role on each card and the problem and fix in a closed dropdown', () => {
    render(<Apps />)
    for (const app of apps) {
      const el = article(app.name)
      expect(within(el).getByText(app.role)).toBeInTheDocument()
      const details = el.querySelector('details')!
      expect(details).not.toHaveAttribute('open')
      expect(within(details).getByText(app.problem)).toBeInTheDocument()
    }
  })
})
