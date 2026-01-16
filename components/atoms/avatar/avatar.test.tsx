import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Avatar } from './avatar'

describe('Avatar Component', () => {
  it('should render the fallback text when no src is provided', () => {
    render(<Avatar fallback="AB" />)

    expect(screen.getByText('AB')).toBeInTheDocument()
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
  })

  it('should render the image when src is provided', () => {
    const testSrc = 'test-image.jpg'
    render(<Avatar src={testSrc} alt="User Avatar" fallback="AB" />)

    const img = screen.getByRole('img')
    expect(img).toBeInTheDocument()
    expect(img).toHaveAttribute('src', testSrc)
    expect(img).toHaveAttribute('alt', 'User Avatar')
  })

  it('should apply correct size classes', () => {
    const { rerender, container } = render(<Avatar size="sm" fallback="SM" />)
    expect(container.firstChild).toHaveClass('size-8')

    rerender(<Avatar size="lg" fallback="LG" />)
    expect(container.firstChild).toHaveClass('size-12')
  })

  it('should apply custom className', () => {
    const { container } = render(<Avatar fallback="A" className="custom-class" />)
    expect(container.firstChild).toHaveClass('custom-class')
  })

  it('should use rounded-lg styling', () => {
    const { container } = render(<Avatar fallback="A" />)
    expect(container.firstChild).toHaveClass('rounded-lg')
  })
})
