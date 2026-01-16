import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { DatePicker } from './date-picker'

describe('DatePicker', () => {
  it('renders correctly', () => {
    render(<DatePicker setDate={() => {}} />)
    expect(screen.getByRole('button')).toBeInTheDocument()
  })

  it('displays placeholder when no date is selected', () => {
    render(<DatePicker setDate={() => {}} placeholder="Select date" />)
    expect(screen.getByText('Select date')).toBeInTheDocument()
  })

  it('renders label correctly', () => {
    render(<DatePicker setDate={() => {}} label="Test Label" />)
    expect(screen.getByText('Test Label')).toBeInTheDocument()
  })

  it('renders error message', () => {
    render(<DatePicker setDate={() => {}} error="Error Message" />)
    expect(screen.getByText('Error Message')).toBeInTheDocument()
    expect(screen.getByText('Error Message')).toHaveClass('text-risk-high')
  })

  it('renders helper text', () => {
    render(<DatePicker setDate={() => {}} helperText="Helper Text" />)
    expect(screen.getByText('Helper Text')).toBeInTheDocument()
  })

  it('renders disabled state', () => {
    render(<DatePicker setDate={() => {}} disabled />)
    expect(screen.getByRole('button')).toBeDisabled()
  })
})
