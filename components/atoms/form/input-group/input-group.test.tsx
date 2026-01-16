import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from './input-group'

describe('InputGroup', () => {
  it('renders with correct role and data-slot', () => {
    render(<InputGroup />)
    const group = screen.getByRole('group')
    expect(group).toHaveAttribute('data-slot', 'input-group')
  })

  it('applies custom className', () => {
    const { container } = render(<InputGroup className="custom-class" />)
    const group = container.querySelector('[data-slot="input-group"]')
    expect(group).toHaveClass('custom-class')
  })
})

describe('InputGroupAddon', () => {
  it('renders with correct role and data-slot', () => {
    render(<InputGroupAddon />)
    const addon = screen.getByRole('group')
    expect(addon).toHaveAttribute('data-slot', 'input-group-addon')
  })

  it('applies align variant correctly', () => {
    const { container } = render(<InputGroupAddon align="inline-end" />)
    const addon = container.querySelector('[data-slot="input-group-addon"]')
    expect(addon).toHaveAttribute('data-align', 'inline-end')
  })

  it('focuses input on click when target is not a button', async () => {
    const user = userEvent.setup()
    render(
      <InputGroup>
        <InputGroupAddon>Icon</InputGroupAddon>
        <InputGroupInput />
      </InputGroup>,
    )
    const addon = screen.getByText('Icon')
    const input = screen.getByRole('textbox')

    await user.click(addon)
    expect(input).toHaveFocus()
  })
})

describe('InputGroupButton', () => {
  it('renders as button element', () => {
    render(<InputGroupButton>Click</InputGroupButton>)
    const button = screen.getByRole('button')
    expect(button).toBeInTheDocument()
  })

  it('applies size variant', () => {
    const { container } = render(<InputGroupButton size="sm">Click</InputGroupButton>)
    const button = container.querySelector('button')
    expect(button).toHaveAttribute('data-size', 'sm')
  })

  it('has default type as button', () => {
    render(<InputGroupButton>Click</InputGroupButton>)
    const button = screen.getByRole('button')
    expect(button).toHaveAttribute('type', 'button')
  })
})

describe('InputGroupText', () => {
  it('renders as span', () => {
    const { container } = render(<InputGroupText>Text</InputGroupText>)
    const span = container.querySelector('span')
    expect(span).toBeInTheDocument()
  })

  it('displays text content', () => {
    render(<InputGroupText>Label</InputGroupText>)
    expect(screen.getByText('Label')).toBeInTheDocument()
  })
})

describe('InputGroupInput', () => {
  it('renders as input element', () => {
    render(<InputGroupInput />)
    const input = screen.getByRole('textbox')
    expect(input).toBeInTheDocument()
  })

  it('has input-group-control data-slot', () => {
    const { container } = render(<InputGroupInput />)
    const input = container.querySelector('input')
    expect(input).toHaveAttribute('data-slot', 'input-group-control')
  })
})

describe('InputGroupTextarea', () => {
  it('renders as textarea element', () => {
    render(<InputGroupTextarea />)
    const textarea = screen.getByRole('textbox')
    expect(textarea).toBeInTheDocument()
  })

  it('has input-group-control data-slot', () => {
    const { container } = render(<InputGroupTextarea />)
    const textarea = container.querySelector('textarea')
    expect(textarea).toHaveAttribute('data-slot', 'input-group-control')
  })
})
