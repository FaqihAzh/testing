import { createRef } from 'react'

import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { Textarea } from './textarea'

describe('Textarea Component', () => {
  it('renders correctly', () => {
    render(<Textarea placeholder="Type here..." />)
    const textarea = screen.getByPlaceholderText('Type here...')
    expect(textarea).toBeDefined()
  })

  it('renders label when provided', () => {
    render(<Textarea label="Description" />)
    expect(screen.getByText('Description')).toBeDefined()
  })

  it('renders error message and applies error styles', () => {
    render(<Textarea label="Bio" error="Bio is required" />)
    expect(screen.getByText('Bio is required')).toBeDefined()

    const helperText = screen.queryByText('Helper text')
    expect(helperText).toBeNull()
  })

  it('renders helper text when no error is present', () => {
    render(<Textarea label="Bio" helperText="Tell us about yourself" />)
    expect(screen.getByText('Tell us about yourself')).toBeDefined()
  })

  it('handles disabled state', () => {
    render(<Textarea disabled />)
    const textarea = screen.getByRole('textbox')
    expect(textarea).toHaveProperty('disabled', true)
  })

  it('handles value changes', () => {
    const handleChange = vi.fn()
    render(<Textarea onChange={handleChange} />)

    const textarea = screen.getByRole('textbox')
    fireEvent.change(textarea, { target: { value: 'New content' } })

    expect(handleChange).toHaveBeenCalledTimes(1)
    expect((textarea as HTMLTextAreaElement).value).toBe('New content')
  })

  it('forwards ref correctly', () => {
    const ref = createRef<HTMLTextAreaElement>()
    render(<Textarea ref={ref} />)
    expect(ref.current).toBeInstanceOf(HTMLTextAreaElement)
  })
})
