import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { CellActions } from './cell-actions'

const mockData = { id: '1' }

describe('CellActions', () => {
  it('renders default actions (Edit & Delete)', () => {
    const onEdit = vi.fn()
    const onDelete = vi.fn()

    render(<CellActions data={mockData} onEdit={onEdit} onDelete={onDelete} />)

    // Open dropdown
    const trigger = screen.getByRole('button', { name: /open actions menu/i })
    fireEvent.click(trigger)

    expect(screen.getByText('Edit')).toBeInTheDocument()
    expect(screen.getByText('Delete')).toBeInTheDocument()
  })

  it('calls onEdit handler when clicked', () => {
    const onEdit = vi.fn()
    render(<CellActions data={mockData} onEdit={onEdit} />)

    fireEvent.click(screen.getByRole('button'))
    fireEvent.click(screen.getByText('Edit'))

    expect(onEdit).toHaveBeenCalledWith(mockData)
  })

  it('does not render hidden actions', () => {
    render(<CellActions data={mockData} onEdit={() => {}} showEdit={false} showDelete={false} />)

    const button = screen.queryByRole('button')
    expect(button).not.toBeInTheDocument()
  })
})
