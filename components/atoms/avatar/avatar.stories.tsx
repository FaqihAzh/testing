import type { Meta, StoryObj } from '@storybook/react'

import { Avatar } from './avatar'

const meta: Meta<typeof Avatar> = {
  title: 'Components/UI/Avatar',
  component: Avatar,
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Ukuran dimensi avatar',
    },
    src: {
      control: 'text',
      description: 'URL sumber gambar',
    },
    fallback: {
      control: 'text',
      description: 'Inisial atau teks yang muncul jika gambar tidak ada',
    },
  },
}

export default meta
type Story = StoryObj<typeof Avatar>

export const WithImage: Story = {
  args: {
    src: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&h=80&fit=crop',
    alt: 'User Profile',
    fallback: 'JD',
    size: 'md',
  },
}

export const FallbackOnly: Story = {
  args: {
    fallback: 'JD',
    size: 'md',
  },
}

export const Sizes: Story = {
  render: () => (
    <div className="flex items-end gap-4">
      <Avatar size="sm" fallback="SM" />
      <Avatar size="md" fallback="MD" />
      <Avatar size="lg" fallback="LG" />
    </div>
  ),
}
