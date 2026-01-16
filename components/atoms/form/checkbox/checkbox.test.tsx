import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { Checkbox, CheckboxGroup } from './checkbox'

describe('Checkbox Component', () => {
  it('should render label and helper text correctly', () => {
    render(<Checkbox label="Remember me" helperText="Keep me logged in on this device" />)
    expect(screen.getByText('Remember me')).toBeInTheDocument()
    expect(screen.getByText('Keep me logged in on this device')).toBeInTheDocument()
  })

  it('should trigger onChange when clicked', async () => {
    const onChange = vi.fn()
    const user = userEvent.setup()

    render(<Checkbox label="Accept Terms" onChange={onChange} />)
    const checkbox = screen.getByRole('checkbox')

    await user.click(checkbox)
    expect(onChange).toHaveBeenCalledWith(true)
  })

  it('should handle indeterminate state via ref', () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const ref = { current: null } as any
    render(<Checkbox label="Select All" indeterminate={true} ref={ref} />)

    const checkbox = screen.getByRole('checkbox') as HTMLInputElement
    expect(checkbox.indeterminate).toBe(true)
    expect(ref.current.indeterminate).toBe(true)
  })

  it('should show error message and apply destructive styles', () => {
    const errorMessage = 'This field is required'
    render(<Checkbox label="Agreed" error={errorMessage} />)

    const errorText = screen.getByText(errorMessage)
    expect(errorText).toHaveClass('text-error-bg')
    expect(errorText).toBeInTheDocument()
  })

  it('should not trigger onChange when disabled', async () => {
    const onChange = vi.fn()
    const user = userEvent.setup()

    render(<Checkbox label="Disabled Item" disabled onChange={onChange} />)
    const checkbox = screen.getByRole('checkbox')

    await user.click(checkbox)
    expect(onChange).not.toHaveBeenCalled()
    expect(checkbox).toBeDisabled()
  })
})

describe('CheckboxGroup Component', () => {
  const options = [
    { label: 'Admin', value: 'admin' },
    { label: 'Editor', value: 'editor' },
  ]

  it('should render all options in the group', () => {
    render(<CheckboxGroup options={options} label="User Roles" />)
    expect(screen.getByText('Admin')).toBeInTheDocument()
    expect(screen.getByText('Editor')).toBeInTheDocument()
  })

  it('should call onChange with the correct array of values', async () => {
    const onChange = vi.fn()
    const user = userEvent.setup()

    render(<CheckboxGroup options={options} value={['admin']} onChange={onChange} />)

    const editorCheckbox = screen.getByText('Editor')
    await user.click(editorCheckbox)

    expect(onChange).toHaveBeenCalledWith(['admin', 'editor'])
  })

  it('should remove value from array when unchecking an item', async () => {
    const onChange = vi.fn()
    const user = userEvent.setup()

    render(<CheckboxGroup options={options} value={['admin', 'editor']} onChange={onChange} />)

    const adminCheckbox = screen.getByText('Admin')
    await user.click(adminCheckbox)

    expect(onChange).toHaveBeenCalledWith(['editor'])
  })
})
