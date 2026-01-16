import { render, screen } from '@testing-library/react'
import { addDays, format } from 'date-fns'
import { describe, expect, it } from 'vitest'

import { DateRangePicker } from './date-range-picker'

describe('DateRangePicker', () => {
  it('renders correctly', () => {
    render(<DateRangePicker setDate={() => {}} />)
    expect(screen.getByRole('button')).toBeInTheDocument()
  })

  it('displays selected range', () => {
    const from = new Date()
    const to = addDays(new Date(), 5)
    render(<DateRangePicker setDate={() => {}} date={{ from, to }} />)
    expect(
      screen.getByText(`${format(from, 'LLL dd, y')} - ${format(to, 'LLL dd, y')}`),
    ).toBeInTheDocument()
  })

  it('renders label correctly', () => {
    render(<DateRangePicker setDate={() => {}} label="Test Label" />)
    expect(screen.getByText('Test Label')).toBeInTheDocument()
  })

  it('renders error message', () => {
    render(<DateRangePicker setDate={() => {}} error="Error Message" />)
    expect(screen.getByText('Error Message')).toBeInTheDocument()
    expect(screen.getByText('Error Message')).toHaveClass('text-risk-high')
  })

  it('renders helper text', () => {
    render(<DateRangePicker setDate={() => {}} helperText="Helper Text" />)
    expect(screen.getByText('Helper Text')).toBeInTheDocument()
  })

  it('renders disabled state', () => {
    render(<DateRangePicker setDate={() => {}} disabled />)
    expect(screen.getByRole('button')).toBeDisabled()
  })
})
