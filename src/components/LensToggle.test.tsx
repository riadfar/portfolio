import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import type { Lens } from '../lib/lens'
import { LensToggle } from './LensToggle'

function Harness({ onChange }: { onChange: (l: Lens) => void }) {
  const [lens, setLens] = useState<Lens>('engineering')
  return (
    <LensToggle
      value={lens}
      onChange={(l) => {
        onChange(l)
        setLens(l)
      }}
    />
  )
}

describe('LensToggle', () => {
  it('selects the clicked lens', async () => {
    const onChange = vi.fn()
    render(<Harness onChange={onChange} />)
    expect(screen.getByRole('group', { name: 'View as' })).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Product' }))
    expect(onChange).toHaveBeenCalledWith('product')
    expect(screen.getByRole('button', { name: 'Product' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: 'Engineering' })).toHaveAttribute('aria-pressed', 'false')
    expect(screen.getByRole('button', { name: 'Quality' })).toHaveAttribute('aria-pressed', 'false')
  })
  it('moves focus and selection with the arrow keys', async () => {
    const onChange = vi.fn()
    render(<Harness onChange={onChange} />)
    const eng = screen.getByRole('button', { name: 'Engineering' })
    expect(eng).toHaveAttribute('tabindex', '0')
    expect(screen.getByRole('button', { name: 'Product' })).toHaveAttribute('tabindex', '-1')
    eng.focus()
    await userEvent.keyboard('{ArrowRight}')
    const product = screen.getByRole('button', { name: 'Product' })
    expect(onChange).toHaveBeenLastCalledWith('product')
    expect(product).toHaveAttribute('aria-pressed', 'true')
    expect(product).toHaveFocus()
    await userEvent.keyboard('{ArrowLeft}{ArrowLeft}')
    expect(screen.getByRole('button', { name: 'Quality' })).toHaveFocus()
  })
})
