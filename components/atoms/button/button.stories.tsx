import type { Meta, StoryObj } from '@storybook/react'
import { AlertTriangle, ArrowRight, CheckCircle, Mail, Plus, Save, Trash2 } from 'lucide-react'

import { Button } from './button'

const meta: Meta<typeof Button> = {
  title: 'Components/UI/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: [
        'default',
        'secondary',
        'outline',
        'ghost',
        'link',
        'destructive',
        'warning',
        'success',
      ],
    },
    size: {
      control: 'select',
      options: ['default', 'sm', 'lg', 'icon', 'icon-sm', 'icon-lg'],
    },
    isLoading: {
      control: 'boolean',
    },
    disabled: {
      control: 'boolean',
    },
    asChild: {
      table: {
        disable: true,
      },
    },
    'aria-label': {
      control: 'text',
      description: 'Accessible label for icon-only buttons',
    },
  },
}

export default meta
type Story = StoryObj<typeof Button>

export const Default: Story = {
  args: {
    children: 'Button',
    variant: 'default',
  },
}

export const Secondary: Story = {
  args: {
    children: 'Secondary Button',
    variant: 'secondary',
  },
}

export const Outline: Story = {
  args: {
    children: 'Outline Button',
    variant: 'outline',
  },
}

export const Ghost: Story = {
  args: {
    children: 'Ghost Button',
    variant: 'ghost',
  },
}

export const Link: Story = {
  args: {
    children: 'Link style',
    variant: 'link',
  },
}

export const Destructive: Story = {
  args: {
    children: 'Delete Record',
    variant: 'destructive',
    leftIcon: <Trash2 className="h-4 w-4" />,
  },
}

export const Warning: Story = {
  args: {
    children: 'Attention Required',
    variant: 'warning',
    leftIcon: <AlertTriangle className="h-4 w-4" />,
  },
}

export const Success: Story = {
  args: {
    children: 'Save Changes',
    variant: 'success',
    leftIcon: <CheckCircle className="h-4 w-4" />,
  },
}

export const LeftIcon: Story = {
  args: {
    children: 'Email Us',
    leftIcon: <Mail className="h-4 w-4" />,
  },
}

export const RightIcon: Story = {
  args: {
    children: 'Next Step',
    rightIcon: <ArrowRight className="h-4 w-4" />,
  },
}

export const Loading: Story = {
  args: {
    children: 'Please wait',
    isLoading: true,
  },
}

export const LoadingWithIcon: Story = {
  args: {
    children: 'Saving Data',
    isLoading: true,
    leftIcon: <Save className="h-4 w-4" />,
  },
}

export const Disabled: Story = {
  args: {
    children: 'Not Clickable',
    disabled: true,
  },
}

export const IconOnly: Story = {
  args: {
    size: 'icon',
    variant: 'outline',
    'aria-label': 'Add new item',
    children: <Plus className="h-5 w-5" aria-hidden />,
  },
}

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      <Button size="sm">Small</Button>
      <Button size="default">Default</Button>
      <Button size="lg">Large</Button>

      <Button size="icon" aria-label="Add item" variant="outline">
        <Plus className="h-4 w-4" aria-hidden />
      </Button>
    </div>
  ),
}
