import type { Meta, StoryObj } from '@storybook/react'
import { Download, Share } from 'lucide-react'

import { CellActions } from './cell-actions'

const meta: Meta<typeof CellActions> = {
  title: 'Components/UI/CellActions',
  component: CellActions,
  tags: ['autodocs'],
  argTypes: {
    onEdit: { action: 'edit clicked' },
    onDelete: { action: 'delete clicked' },
    onView: { action: 'view clicked' },
  },
  decorators: [
    (Story) => (
      <div className="flex justify-center items-center h-50 w-full">
        <Story />
      </div>
    ),
  ],
}

export default meta
type Story = StoryObj<typeof CellActions>

const mockData = { id: '123', name: 'Test Item' }

export const Default: Story = {
  args: {
    data: mockData,
    showEdit: true,
    showDelete: true,
  },
}

export const WithView: Story = {
  args: {
    data: mockData,
    showView: true,
    showEdit: true,
    showDelete: true,
  },
}

export const CustomActions: Story = {
  args: {
    data: mockData,
    showEdit: false,
    showDelete: false,
    actions: [
      {
        label: 'Download PDF',
        icon: Download,
        onClick: (data) => alert(`Downloading ${data.id}`),
      },
      {
        label: 'Share',
        icon: Share,
        onClick: (data) => alert(`Sharing ${data.id}`),
        separator: true,
      },
    ],
  },
}
