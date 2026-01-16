import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Badge } from './badge'

describe('Badge Component', () => {
  it('renders correctly with default props', () => {
    render(<Badge>Test Badge</Badge>)

    const badge = screen.getByText('Test Badge')
    expect(badge).toBeInTheDocument()

    expect(badge).toHaveClass('bg-primary-lighter')
    expect(badge).toHaveClass('text-primary')
  })

  it('applies the correct variant classes', () => {
    const { rerender } = render(<Badge variant="destructive">Destructive</Badge>)

    const destructiveBadge = screen.getByText('Destructive')
    expect(destructiveBadge).toHaveClass('bg-risk-high-bg')
    expect(destructiveBadge).toHaveClass('text-risk-high')

    rerender(<Badge variant="success">Success</Badge>)
    const successBadge = screen.getByText('Success')
    expect(successBadge).toHaveClass('bg-risk-low-bg')
    expect(successBadge).toHaveClass('text-risk-low')

    rerender(<Badge variant="statOnProgress">On Progress</Badge>)
    const progressBadge = screen.getByText('On Progress')
    expect(progressBadge).toHaveClass('text-status-dalam-penilaian')
    expect(progressBadge).toHaveClass('bg-info-bg')

    rerender(<Badge variant="statWaiting">Waiting</Badge>)
    const waitingBadge = screen.getByText('Waiting')
    expect(waitingBadge).toHaveClass('text-status-proses-swa')
    expect(waitingBadge).toHaveClass('bg-status-proses-swa-bg')
  })

  it('accepts custom className', () => {
    render(<Badge className="custom-class">Custom</Badge>)
    const badge = screen.getByText('Custom')
    expect(badge).toHaveClass('custom-class')
  })

  it('renders with children', () => {
    render(
      <Badge>
        <span data-testid="icon">Icon</span>
        Text
      </Badge>,
    )
    expect(screen.getByTestId('icon')).toBeInTheDocument()
    expect(screen.getByText('Text')).toBeInTheDocument()
  })

  it('applies base styles', () => {
    render(<Badge>Test</Badge>)
    const badge = screen.getByText('Test')
    expect(badge).toHaveClass('inline-flex')
    expect(badge).toHaveClass('items-center')
    expect(badge).toHaveClass('rounded-full')
    expect(badge).toHaveClass('text-xs')
    expect(badge).toHaveClass('font-semibold')
  })

  it('supports additional HTML attributes', () => {
    render(
      <Badge data-testid="badge" aria-label="Test Badge">
        Badge
      </Badge>,
    )
    const badge = screen.getByTestId('badge')
    expect(badge).toHaveAttribute('aria-label', 'Test Badge')
  })

  it('renders as a div element', () => {
    render(<Badge>Test</Badge>)
    const badge = screen.getByText('Test')
    expect(badge.tagName).toBe('DIV')
  })
})
