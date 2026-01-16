import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { Combobox } from './combobox'

const mockOptions = ['Apple', 'Banana', 'Cherry']

describe('Combobox', () => {
  it('renders label and placeholder', () => {
    render(
      <Combobox
        label="Fruits"
        options={mockOptions}
        value=""
        onChange={() => {}}
        placeholder="Select a fruit"
      />,
    )

    expect(screen.getByText('Fruits')).toBeInTheDocument()
    expect(screen.getByText('Select a fruit')).toBeInTheDocument()
  })

  it('opens popover and shows options on click', () => {
    render(<Combobox label="Fruits" options={mockOptions} value="" onChange={() => {}} />)

    const trigger = screen.getByRole('combobox')
    fireEvent.click(trigger)

    expect(screen.getByPlaceholderText(/Cari fruits/i)).toBeInTheDocument()
    expect(screen.getByText('Apple')).toBeInTheDocument()
    expect(screen.getByText('Banana')).toBeInTheDocument()
    expect(screen.getByText('Cherry')).toBeInTheDocument()
  })

  it('filters options based on search query', () => {
    render(<Combobox label="Fruits" options={mockOptions} value="" onChange={() => {}} />)

    fireEvent.click(screen.getByRole('combobox'))

    const searchInput = screen.getByPlaceholderText(/Cari fruits/i)
    fireEvent.change(searchInput, { target: { value: 'nan' } })

    expect(screen.getByText('Banana')).toBeInTheDocument()
    expect(screen.queryByText('Apple')).not.toBeInTheDocument()
    expect(screen.queryByText('Cherry')).not.toBeInTheDocument()
  })

  it('calls onChange and closes popover when an option is selected', () => {
    const handleChange = vi.fn()
    render(<Combobox label="Fruits" options={mockOptions} value="" onChange={handleChange} />)

    fireEvent.click(screen.getByRole('combobox'))
    fireEvent.click(screen.getByText('Apple'))

    expect(handleChange).toHaveBeenCalledWith('Apple')
    expect(screen.queryByPlaceholderText(/Cari fruits/i)).not.toBeInTheDocument()
  })

  it('renders in disabled state', () => {
    render(
      <Combobox
        label="Fruits"
        options={mockOptions}
        value="Apple"
        onChange={() => {}}
        disabled={true}
      />,
    )

    const trigger = screen.getByRole('combobox')
    expect(trigger).toBeDisabled()
  })

  it('shows error message', () => {
    render(
      <Combobox
        label="Fruits"
        options={mockOptions}
        value=""
        onChange={() => {}}
        error="This field is required"
      />,
    )

    expect(screen.getByText('This field is required')).toBeInTheDocument()
  })

  it('supports rich options with descriptions', () => {
    const richOptions = [
      { label: 'Option A', value: 'a', description: 'Description A' },
      { label: 'Option B', value: 'b', description: 'Description B' },
    ]
    render(<Combobox label="Test" options={richOptions} value="" onChange={() => {}} />)

    fireEvent.click(screen.getByRole('combobox'))

    expect(screen.getByText('Option A')).toBeInTheDocument()
    expect(screen.getByText('Description A')).toBeInTheDocument()
  })
})
