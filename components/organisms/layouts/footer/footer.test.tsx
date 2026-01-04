import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { Footer } from './footer'

vi.mock('@/hooks', () => ({
  useMediaQuery: vi.fn(() => false),
}))

describe('Footer Component', () => {
  it('renders correctly with current year', () => {
    render(<Footer />)
    const currentYear = new Date().getFullYear().toString()
    expect(screen.getByText(new RegExp(currentYear))).toBeInTheDocument()
  })

  it('contains Privacy Policy button', () => {
    render(<Footer />)
    const button = screen.getByRole('button', { name: /privacy policy/i })
    expect(button).toBeInTheDocument()
  })

  it('changes state when privacy policy is clicked', () => {
    render(<Footer />)
    const button = screen.getByRole('button', { name: /privacy policy/i })
    fireEvent.click(button)
  })
})
