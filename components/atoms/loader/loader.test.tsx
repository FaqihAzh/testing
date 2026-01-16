import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Loader } from './loader'

describe('Loader', () => {
  it('renders with default props', () => {
    render(<Loader />)
    const loader = screen.getByText('Loading...')
    expect(loader).toBeInTheDocument()
    expect(loader.parentElement).toHaveClass('w-8 h-8 border-3 border-primary/30 border-t-primary')
  })

  it('renders with custom size', () => {
    render(<Loader size="lg" />)
    const loader = screen.getByText('Loading...').parentElement
    expect(loader).toHaveClass('w-12 h-12 border-4')
  })

  it('renders with custom variant', () => {
    render(<Loader variant="secondary" />)
    const loader = screen.getByText('Loading...').parentElement
    expect(loader).toHaveClass('border-secondary/30 border-t-secondary')
  })

  it('passes custom className', () => {
    render(<Loader className="custom-class" />)
    const loader = screen.getByText('Loading...').parentElement
    expect(loader).toHaveClass('custom-class')
  })
})
