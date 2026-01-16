import type { Meta, StoryObj } from '@storybook/react'

import { Checkbox, CheckboxGroup } from './checkbox'

const meta: Meta<typeof Checkbox> = {
  title: 'Components/Form/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
}

export default meta

export const Single: StoryObj<typeof Checkbox> = {
  args: {
    label: 'Ingat Saya',
    helperText: 'Simpan sesi login di perangkat ini',
  },
}

export const GroupVertical: StoryObj<typeof CheckboxGroup> = {
  render: (args) => <CheckboxGroup {...args} />,
  args: {
    label: 'Pilih Role User',
    options: [
      { label: 'Administrator', value: 'admin' },
      { label: 'Vendor', value: 'vendor' },
      { label: 'Approver', value: 'approver', disabled: true },
    ],
    orientation: 'vertical',
  },
}

export const GroupHorizontal: StoryObj<typeof CheckboxGroup> = {
  render: (args) => <CheckboxGroup {...args} />,
  args: {
    label: 'Hari Kerja',
    options: [
      { label: 'Senin', value: 'mon' },
      { label: 'Selasa', value: 'tue' },
      { label: 'Rabu', value: 'wed' },
    ],
    orientation: 'horizontal',
  },
}
