import { useState } from 'react'

import type { Meta, StoryObj } from '@storybook/react'

import { RoleSwitcher } from './role-switcher'

const meta: Meta<typeof RoleSwitcher> = {
  title: 'Components/UI/RoleSwitcher',
  component: RoleSwitcher,
  tags: ['autodocs'],
  argTypes: {
    onRoleChange: { action: 'role changed' },
  },
}

export default meta
type Story = StoryObj<typeof RoleSwitcher>

const mockRoles = [
  { value: 'admin', label: 'Administrator' },
  { value: 'user', label: 'Regular User' },
  { value: 'editor', label: 'Content Editor' },
]

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const RoleSwitcherWithState = (args: any) => {
  const [currentRole, setCurrentRole] = useState(args.currentRole)
  return (
    <div className="w-75 p-4">
      <RoleSwitcher
        {...args}
        currentRole={currentRole}
        onRoleChange={(val) => {
          setCurrentRole(val)
          args.onRoleChange?.(val)
        }}
      />
    </div>
  )
}

export const Default: Story = {
  render: (args) => <RoleSwitcherWithState {...args} />,
  args: {
    roles: mockRoles,
    currentRole: 'admin',
  },
}

export const EmptySelection: Story = {
  render: (args) => <RoleSwitcherWithState {...args} />,
  args: {
    roles: mockRoles,
    currentRole: '',
  },
}
