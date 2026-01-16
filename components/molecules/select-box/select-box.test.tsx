import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { SelectBox } from './select-box'

const mockOptions = [
  { label: 'Apple', value: 'apple' },
  { label: 'Banana', value: 'banana' },
  { label: 'Cherry', value: 'cherry' },
]

describe('SelectBox', () => {
  it('renders title and opens dropdown', () => {
    render(
      <SelectBox title="Fruits" options={mockOptions} selectedValues={[]} onChange={() => {}} />,
    )

    expect(screen.getByText('Fruits')).toBeInTheDocument()

    // Click trigger
    const trigger = screen.getByText('Fruits')
    fireEvent.click(trigger)

    expect(screen.getByPlaceholderText(/Search Fruits/i)).toBeInTheDocument()
    expect(screen.getByText('Apple')).toBeInTheDocument()
  })

  it('filters options based on search', async () => {
    render(<SelectBox options={mockOptions} selectedValues={[]} onChange={() => {}} />)

    fireEvent.click(screen.getByText('Select options'))

    const input = screen.getByPlaceholderText(/Search/i)
    fireEvent.change(input, { target: { value: 'Banana' } })

    expect(screen.queryByText('Apple')).not.toBeInTheDocument()
    expect(screen.getByText('Banana')).toBeInTheDocument()
  })

  it('calls onChange when selecting an item', () => {
    const handleChange = vi.fn()
    render(<SelectBox options={mockOptions} selectedValues={[]} onChange={handleChange} />)

    fireEvent.click(screen.getByText('Select options'))
    fireEvent.click(screen.getByText('Apple'))

    expect(handleChange).toHaveBeenCalledWith(['apple'])
  })

  it('shows badge count for multiple selections', () => {
    render(
      <SelectBox options={mockOptions} selectedValues={['apple', 'banana']} onChange={() => {}} />,
    )

    expect(screen.getByText('2 selected')).toBeInTheDocument()
  })
})
