import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { content } from '../content'
import { CvMenu } from './CvMenu'

const cvFor = (lens: string) => content.cvs.find((c) => c.lens === lens)!.file

describe('CvMenu', () => {
  it('toggles, closes on Escape and returns focus to the button', async () => {
    const user = userEvent.setup()
    render(<CvMenu lens="engineering" />)
    const button = screen.getByRole('button', { name: /download cv/i })
    expect(button).toHaveAttribute('aria-expanded', 'false')
    await user.click(button)
    expect(button).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getAllByRole('link')).toHaveLength(content.cvs.length)
    await user.tab()
    await user.keyboard('{Escape}')
    expect(button).toHaveAttribute('aria-expanded', 'false')
    expect(button).toHaveFocus()
    expect(screen.queryByRole('link')).toBeNull()
  })
  it('lists the CV for the current lens first, marked as recommended', async () => {
    const user = userEvent.setup()
    render(<CvMenu lens="quality" />)
    await user.click(screen.getByRole('button', { name: /download cv/i }))
    const [first, ...rest] = screen.getAllByRole('link')
    expect(first).toHaveAttribute('href', cvFor('quality'))
    expect(first).toHaveAttribute('download')
    expect(first).toHaveAccessibleName(/recommended for this view/i)
    for (const r of rest) expect(r).not.toHaveAccessibleName(/recommended/i)
  })
  it('opens with ArrowDown and focuses the first item', async () => {
    const user = userEvent.setup()
    render(<CvMenu lens="product" />)
    screen.getByRole('button', { name: /download cv/i }).focus()
    await user.keyboard('{ArrowDown}')
    expect(screen.getAllByRole('link')[0]).toHaveFocus()
    expect(screen.getAllByRole('link')[0]).toHaveAttribute('href', cvFor('product'))
  })
})
