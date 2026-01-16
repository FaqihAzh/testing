import type { Meta, StoryObj } from '@storybook/react'
import { Eye, Lock, Search } from 'lucide-react'

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from './input-group'

const meta: Meta<typeof InputGroup> = {
  title: 'Components/Form/InputGroup',
  component: InputGroup,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <InputGroup>
      <InputGroupInput placeholder="Enter text..." />
    </InputGroup>
  ),
}

export const WithAddonStart: Story = {
  render: () => (
    <InputGroup>
      <InputGroupAddon align="inline-start">
        <Search className="size-4" />
      </InputGroupAddon>
      <InputGroupInput placeholder="Search..." />
    </InputGroup>
  ),
}

export const WithAddonEnd: Story = {
  render: () => (
    <InputGroup>
      <InputGroupInput placeholder="Enter password..." />
      <InputGroupAddon align="inline-end">
        <Lock className="size-4" />
      </InputGroupAddon>
    </InputGroup>
  ),
}

export const WithButton: Story = {
  render: () => (
    <InputGroup>
      <InputGroupInput placeholder="Search..." />
      <InputGroupButton>Search</InputGroupButton>
    </InputGroup>
  ),
}

export const WithText: Story = {
  render: () => (
    <InputGroup>
      <InputGroupText>$</InputGroupText>
      <InputGroupInput type="number" placeholder="0.00" />
    </InputGroup>
  ),
}

export const WithTextarea: Story = {
  render: () => (
    <InputGroup>
      <InputGroupTextarea placeholder="Enter your message..." />
    </InputGroup>
  ),
}

export const WithError: Story = {
  render: () => (
    <InputGroup>
      <InputGroupInput placeholder="Invalid input" aria-invalid="true" />
    </InputGroup>
  ),
}

export const Complex: Story = {
  render: () => (
    <InputGroup>
      <InputGroupAddon align="inline-start">
        <Eye className="size-4" />
      </InputGroupAddon>
      <InputGroupInput type="password" placeholder="Enter password..." />
      <InputGroupButton variant="ghost" size="icon-xs">
        <Eye className="size-3.5" />
      </InputGroupButton>
    </InputGroup>
  ),
}
