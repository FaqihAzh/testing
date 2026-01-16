import type { Meta, StoryObj } from '@storybook/react'

import { Calendar } from './calendar'

const meta: Meta<typeof Calendar> = {
  title: 'Components/UI/Calendar',
  component: Calendar,
  tags: ['autodocs'],
  args: {
    mode: 'single',
    selected: new Date(),
  },
}

export default meta
type Story = StoryObj<typeof Calendar>

export const Default: Story = {
  args: {
    mode: 'single',
    selected: new Date(),
    className: 'rounded-md border',
  },
}

export const Multiple: Story = {
  args: {
    mode: 'multiple',
    selected: [new Date(), new Date(new Date().setDate(new Date().getDate() + 5))],
    className: 'rounded-md border',
  },
}

export const Range: Story = {
  args: {
    mode: 'range',
    selected: {
      from: new Date(),
      to: new Date(new Date().setDate(new Date().getDate() + 5)),
    },
    className: 'rounded-md border',
  },
}
