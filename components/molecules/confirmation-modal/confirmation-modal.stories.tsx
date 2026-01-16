import type { Meta, StoryObj } from '@storybook/react'

import { ConfirmationModal } from './confirmation-modal'

const meta: Meta<typeof ConfirmationModal> = {
  title: 'Components/UI/ConfirmationModal',
  component: ConfirmationModal,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'destructive', 'warning', 'info', 'success'],
    },
    open: {
      control: 'boolean',
    },
    isLoading: {
      control: 'boolean',
    },
  },
}

export default meta
type Story = StoryObj<typeof ConfirmationModal>

export const Default: Story = {
  args: {
    open: true,
    title: 'Are you sure?',
    description: 'This action cannot be undone.',
    variant: 'default',
    confirmText: 'Confirm',
    cancelText: 'Cancel',
  },
}

export const Destructive: Story = {
  args: {
    open: true,
    title: 'Delete Account',
    description: 'Are you sure you want to delete your account? This action is permanent.',
    variant: 'destructive',
    confirmText: 'Delete',
  },
}

export const Warning: Story = {
  args: {
    open: true,
    title: 'Unsaved Changes',
    description: 'You have unsaved changes. Are you sure you want to leave?',
    variant: 'warning',
    confirmText: 'Leave',
  },
}

export const Info: Story = {
  args: {
    open: true,
    title: 'Update Available',
    description: 'A new version of the application is available.',
    variant: 'info',
    confirmText: 'Update',
  },
}

export const Success: Story = {
  args: {
    open: true,
    title: 'Payment Successful',
    description: 'Your payment has been processed successfully.',
    variant: 'success',
    confirmText: 'Done',
    cancelText: 'Close',
  },
}

export const Loading: Story = {
  args: {
    open: true,
    title: 'Processing...',
    description: 'Please wait while we process your request.',
    isLoading: true,
  },
}
