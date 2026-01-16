import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Separator } from './separator'

describe('Separator', () => {
  it('renders separator with default horizontal orientation', () => {
    render(<Separator data-testid="sep" />)
    const separator = screen.getByTestId('sep')

    expect(separator).toBeInTheDocument()
    expect(separator).toHaveAttribute('data-orientation', 'horizontal')
  })

  it('renders separator as decorative by default', () => {
    render(<Separator data-testid="sep" />)
    const separator = screen.getByTestId('sep')

    expect(separator).not.toHaveAttribute('role', 'separator')
  })

  it('renders separator with vertical orientation', () => {
    render(<Separator orientation="vertical" data-testid="sep" />)
    const separator = screen.getByTestId('sep')

    expect(separator).toHaveAttribute('data-orientation', 'vertical')
  })

  it('renders separator as accessible (non-decorative) when specified', () => {
    render(<Separator decorative={false} data-testid="sep" />)
    const separator = screen.getByTestId('sep')

    expect(separator).toHaveAttribute('role', 'separator')
  })

  it('applies custom className', () => {
    render(<Separator className="custom-class" data-testid="sep" />)
    const separator = screen.getByTestId('sep')

    expect(separator).toHaveClass('custom-class')
  })

  it('applies default styling classes', () => {
    render(<Separator data-testid="sep" />)
    const separator = screen.getByTestId('sep')

    expect(separator).toHaveClass('bg-border', 'shrink-0')
  })

  it('forwards additional props to root element', () => {
    render(<Separator data-testid="custom-separator" title="test-title" />)
    const separator = screen.getByTestId('custom-separator')

    expect(separator).toBeInTheDocument()
    expect(separator).toHaveAttribute('title', 'test-title')
  })
})
