import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { RoleSwitcher } from './role-switcher'

const mockRoles = [
  { value: 'admin', label: 'Administrator' },
  { value: 'user', label: 'User' },
]

describe('RoleSwitcher', () => {
  it('renders current role correctly', () => {
    render(<RoleSwitcher roles={mockRoles} currentRole="admin" onRoleChange={() => {}} />)
    expect(screen.getByText('Administrator')).toBeInTheDocument()
  })

  it('renders placeholder when no role matches', () => {
    render(<RoleSwitcher roles={mockRoles} currentRole="guest" onRoleChange={() => {}} />)
    expect(screen.getByText('Pilih Hak Akses Role')).toBeInTheDocument()
  })

  it('opens popover and selects new role', () => {
    const handleChange = vi.fn()
    render(<RoleSwitcher roles={mockRoles} currentRole="admin" onRoleChange={handleChange} />)

    // Click trigger
    const trigger = screen.getByRole('combobox')
    fireEvent.click(trigger)

    // Check popover content
    expect(screen.getByText('User')).toBeInTheDocument()

    // Click option
    fireEvent.click(screen.getByText('User'))

    expect(handleChange).toHaveBeenCalledWith('user')
  })
})
