import { useState } from 'react'

import type { Meta, StoryObj } from '@storybook/react'
import { addDays } from 'date-fns'

import { DatePicker } from './date-picker'

const meta: Meta<typeof DatePicker> = {
  title: 'Components/Form/DatePicker',
  component: DatePicker,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof DatePicker>

export const Default: Story = {
  args: {},
}

export const WithPlaceholder: Story = {
  args: {
    placeholder: 'Select birthday',
  },
}

export const WithPreselectedDate: Story = {
  args: {
    date: new Date(),
  },
}

export const WithLabel: Story = {
  args: {
    label: 'Date of Birth',
    placeholder: 'Select your birth date',
  },
}

export const WithHelperText: Story = {
  args: {
    label: 'Appointment Date',
    helperText: 'Please select a weekday',
  },
}

export const WithError: Story = {
  args: {
    label: 'Date of Birth',
    error: 'Date is required',
  },
}

export const Disabled: Story = {
  args: {
    label: 'Disabled Input',
    disabled: true,
    date: new Date(),
  },
}

export const Required: Story = {
  args: {
    label: 'Required Input',
    required: true,
  },
}

export const WithMinMax: Story = {
  args: {
    label: 'Date Limit',
    helperText: 'Select date within next 7 days',
    minDate: new Date(),
    maxDate: addDays(new Date(), 7),
  },
}

export const Interactive: Story = {
  render: function Render() {
    // Memberikan nama "Render" (Huruf Kapital) mengatasi masalah ESLint
    const [date, setDate] = useState<Date | undefined>(new Date())

    return (
      <div className="w-[300px] space-y-4">
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium">Interactive Date Picker</label>
          <DatePicker date={date} setDate={setDate} />
        </div>
        <div className="text-sm border p-2 rounded bg-slate-50">
          Selected: {date ? date.toDateString() : 'None'}
        </div>
      </div>
    )
  },
}
