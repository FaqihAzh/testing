import type { Meta, StoryObj } from '@storybook/react'

import { Loader } from './loader'

const meta: Meta<typeof Loader> = {
  title: 'Components/UI/Loader',
  component: Loader,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg', 'xl'],
    },
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'white'],
    },
  },
}

export default meta
type Story = StoryObj<typeof Loader>

export const Default: Story = {
  args: {
    size: 'md',
    variant: 'primary',
  },
}

export const Small: Story = {
  args: {
    size: 'sm',
    variant: 'primary',
  },
}

export const Large: Story = {
  args: {
    size: 'lg',
    variant: 'primary',
  },
}

export const ExtraLarge: Story = {
  args: {
    size: 'xl',
    variant: 'primary',
  },
}

export const Secondary: Story = {
  args: {
    variant: 'secondary',
  },
}

export const White: Story = {
  args: {
    variant: 'white',
  },
  parameters: {
    backgrounds: { default: 'dark' },
  },
}
