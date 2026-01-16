import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { InfoBanner } from './info-banner'

describe('InfoBanner Component', () => {
  it('should render the default title and children correctly', () => {
    render(<InfoBanner>This is a message</InfoBanner>)

    expect(screen.getByText('Informasi Penting')).toBeInTheDocument()
    expect(screen.getByText('This is a message')).toBeInTheDocument()
  })

  it('should render a custom title when provided', () => {
    render(<InfoBanner title="Attention Required">Custom content</InfoBanner>)

    expect(screen.getByText('Attention Required')).toBeInTheDocument()
    expect(screen.queryByText('Informasi Penting')).not.toBeInTheDocument()
  })

  it('should apply the correct styling classes for warning theme', () => {
    const { container } = render(<InfoBanner>Styled Banner</InfoBanner>)
    const banner = container.firstChild as HTMLElement

    // Memastikan kelas warna warning sesuai dengan desain
    expect(banner).toHaveClass('bg-warning-bg')
    expect(banner).toHaveClass('border-warning')
    expect(banner).toHaveClass('text-risk-moderate')
  })

  it('should render the Info icon from lucide-react', () => {
    const { container } = render(<InfoBanner>Icon Test</InfoBanner>)
    const icon = container.querySelector('svg')

    expect(icon).toBeInTheDocument()
    expect(icon).toHaveClass('lucide-info')
  })

  it('should accept and apply additional custom className', () => {
    render(<InfoBanner className="custom-margin">Margin Test</InfoBanner>)

    const banner = screen.getByText('Margin Test').closest('div')?.parentElement
    expect(banner).toHaveClass('custom-margin')
  })
})
