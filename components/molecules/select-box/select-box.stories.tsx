import { useState } from 'react'

import type { Meta, StoryObj } from '@storybook/react'
import { Building, User } from 'lucide-react'

import { SelectBox } from './select-box'

const meta: Meta<typeof SelectBox> = {
  title: 'Components/UI/SelectBox',
  component: SelectBox,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof SelectBox>

const mockOptions = [
  { label: 'Jakarta', value: 'jkt', icon: Building },
  { label: 'Bandung', value: 'bdg', icon: Building },
  { label: 'Surabaya', value: 'sby', icon: Building },
  { label: 'Admin', value: 'admin', icon: User },
]

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const SelectBoxWithState = (args: any) => {
  const [selected, setSelected] = useState<string[]>(args.selectedValues || [])
  return (
    <div className="size-100 p-4">
      <SelectBox {...args} selectedValues={selected} onChange={setSelected} />
    </div>
  )
}

export const Default: Story = {
  render: (args) => <SelectBoxWithState {...args} />,
  args: {
    title: 'Pilih Kota',
    options: mockOptions,
    selectedValues: [],
  },
}

export const PreSelected: Story = {
  render: (args) => <SelectBoxWithState {...args} />,
  args: {
    title: 'Pilih Kota',
    options: mockOptions,
    selectedValues: ['jkt', 'bdg'],
  },
}
