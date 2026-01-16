import type { Meta, StoryObj } from '@storybook/react'

import { Textarea } from './textarea'

const meta: Meta<typeof Textarea> = {
  title: 'Components/Form/Textarea',
  component: Textarea,
  tags: ['autodocs'],
  argTypes: {
    disabled: { control: 'boolean' },
    labelRequired: { control: 'boolean' },
    error: { control: 'text' },
  },
}

export default meta
type Story = StoryObj<typeof Textarea>

export const Default: Story = {
  args: {
    placeholder: 'Type your message here.',
  },
}

export const WithLabel: Story = {
  args: {
    label: 'Description',
    placeholder: 'Enter project description',
  },
}

export const WithHelperText: Story = {
  args: {
    label: 'Bio',
    placeholder: 'Tell us a little bit about yourself',
    helperText: 'You can @mention other users and organizations.',
  },
}

export const WithError: Story = {
  args: {
    label: 'Feedback',
    placeholder: 'Your feedback',
    defaultValue: 'This is invalid content',
    error: 'Message must be at least 10 characters.',
  },
}

export const Disabled: Story = {
  args: {
    label: 'Read Only',
    value: 'This content cannot be edited.',
    disabled: true,
  },
}

export const RequiredLabel: Story = {
  args: {
    label: 'Notes',
    labelRequired: true,
    placeholder: 'This field is required',
  },
}
