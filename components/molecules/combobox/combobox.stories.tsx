import { useState } from 'react'

import type { Meta, StoryObj } from '@storybook/react'

import { Combobox } from './combobox'

const meta: Meta<typeof Combobox> = {
  title: 'Components/UI/Combobox',
  component: Combobox,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Combobox>

const mockOptions = [
  'Unit Induk Distribusi (UID) Jakarta Raya',
  'Unit Pelaksana Pelayanan Pelanggan (UP3) Menteng',
  'Unit Pelaksana Pengatur Distribusi (UP2D) Jakarta Raya',
  'Unit Pelaksana Transmisi (UPT) Pulo Gadung',
]

const mockRichOptions = [
  {
    label: 'Item Pekerjaan Utama',
    value: '2',
    description: 'Hanya berisi nama pekerjaan tanpa penilaian risiko.',
  },
  {
    label: 'Item dengan Penilaian Risiko',
    value: '3',
    description: 'Memerlukan pemilihan kategori risiko (R/S/T).',
  },
]

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const ComboboxWithState = (args: any) => {
  const [value, setValue] = useState<string>(args.value || '')
  return (
    <div className="w-full max-w-md p-4 bg-gray-50 rounded-lg">
      <Combobox {...args} value={value} onChange={setValue} />
    </div>
  )
}

export const Default: Story = {
  render: (args) => <ComboboxWithState {...args} />,
  args: {
    label: 'Pilih Unit',
    options: mockOptions,
    value: '',
    placeholder: 'Silakan pilih unit...',
  },
}

export const WithRichOptions: Story = {
  render: (args) => <ComboboxWithState {...args} />,
  args: {
    label: 'Jenis Pekerjaan',
    options: mockRichOptions,
    value: '',
    placeholder: 'Pilih jenis pekerjaan...',
    showSearch: false,
  },
}

export const Disabled: Story = {
  render: (args) => <ComboboxWithState {...args} />,
  args: {
    label: 'Unit (Disabled)',
    options: mockOptions,
    value: mockOptions[0],
    disabled: true,
  },
}

export const RequiredWithError: Story = {
  render: (args) => <ComboboxWithState {...args} />,
  args: {
    label: 'Propinsi',
    options: ['DKI Jakarta', 'Jawa Barat', 'Jawa Tengah'],
    value: '',
    required: true,
    error: 'Propinsi wajib dipilih',
  },
}
