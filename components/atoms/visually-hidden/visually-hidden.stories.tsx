import type { Meta, StoryObj } from '@storybook/react'
import { Search } from 'lucide-react'

import { Button } from '@/components/atoms'

import { VisuallyHidden } from './visually-hidden'

const meta: Meta<typeof VisuallyHidden> = {
  title: 'Components/UI/VisuallyHidden',
  component: VisuallyHidden,
  tags: ['autodocs'],
  argTypes: {
    children: {
      control: 'text',
      description: 'Content to be hidden visually but available to screen readers',
    },
  },
}

export default meta
type Story = StoryObj<typeof VisuallyHidden>

export const Default: Story = {
  args: {
    children: 'This text is hidden from the eye but not from the machine.',
  },
}

export const IconButtonExample: Story = {
  render: () => (
    <Button variant="outline" size="icon">
      <Search className="size-4" />
      <VisuallyHidden>Search database</VisuallyHidden>
    </Button>
  ),
}

export const InsideFormLabel: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      <label htmlFor="email">
        Email <VisuallyHidden>(Required)</VisuallyHidden>
      </label>
      <input
        id="email"
        type="email"
        placeholder="user@example.com"
        className="border p-2 rounded"
      />
    </div>
  ),
}
