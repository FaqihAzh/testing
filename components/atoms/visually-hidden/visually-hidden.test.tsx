import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { VisuallyHidden } from './visually-hidden'

describe('VisuallyHidden Component', () => {
  it('should render children correctly in the document', () => {
    render(<VisuallyHidden>Hidden Message</VisuallyHidden>)

    const element = screen.getByText('Hidden Message')
    expect(element).toBeInTheDocument()
  })

  it('should have the correct accessibility styles', () => {
    render(<VisuallyHidden>Accessible Text</VisuallyHidden>)

    const element = screen.getByText('Accessible Text')

    expect(element).toHaveClass('absolute')
    expect(element).toHaveClass('h-px')
    expect(element).toHaveClass('w-px')
    expect(element).toHaveClass('overflow-hidden')
  })

  it('should apply custom className when provided', () => {
    render(<VisuallyHidden className="custom-test">Hidden</VisuallyHidden>)

    const element = screen.getByText('Hidden')
    expect(element).toHaveClass('custom-test')
  })

  it('should use a span element by default', () => {
    render(<VisuallyHidden>Span Content</VisuallyHidden>)

    const element = screen.getByText('Span Content')
    expect(element.tagName).toBe('SPAN')
  })
})
