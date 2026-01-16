import type { Meta, StoryObj } from '@storybook/react'

import { Separator } from './separator'

const meta = {
  title: 'Components/UI/Separator',
  component: Separator,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Separator>

export default meta
type Story = StoryObj<typeof meta>

export const Horizontal: Story = {
  args: {
    orientation: 'horizontal',
  },
  render: (args) => (
    <div className="w-64">
      <Separator {...args} />
    </div>
  ),
}

export const Vertical: Story = {
  args: {
    orientation: 'vertical',
  },
  render: (args) => (
    <div className="h-64">
      <Separator {...args} />
    </div>
  ),
}

export const WithMargin: Story = {
  args: {
    orientation: 'horizontal',
    className: 'my-4',
  },
  render: (args) => (
    <div className="w-64">
      <div>Content above</div>
      <Separator {...args} />
      <div>Content below</div>
    </div>
  ),
}
