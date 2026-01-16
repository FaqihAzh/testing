import { useState } from 'react'
import { DateRange } from 'react-day-picker'

import type { Meta, StoryObj } from '@storybook/react'
import { addDays } from 'date-fns'

import { DateRangePicker } from './date-range-picker'

const meta: Meta<typeof DateRangePicker> = {
  title: 'Components/Form/DateRangePicker',
  component: DateRangePicker,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof DateRangePicker>

export const Default: Story = {
  args: {},
}

export const WithPlaceholder: Story = {
  args: {
    placeholder: 'Select vacation period',
  },
}

export const WithPreselectedRange: Story = {
  args: {
    date: {
      from: new Date(),
      to: addDays(new Date(), 7),
    },
  },
}

export const WithLabel: Story = {
  args: {
    label: 'Booking Period',
  },
}

export const WithHelperText: Story = {
  args: {
    label: 'Vacation Dates',
    helperText: 'Select your vacation duration',
  },
}

export const WithError: Story = {
  args: {
    label: 'Forbidden Dates',
    error: 'These dates are not available',
  },
}

export const Disabled: Story = {
  args: {
    label: 'Disabled Range',
    disabled: true,
    date: {
      from: new Date(),
      to: addDays(new Date(), 3),
    },
  },
}

export const WithMinMax: Story = {
  args: {
    label: 'Date Range Limit',
    helperText: 'Select dates within next 14 days',
    minDate: new Date(),
    maxDate: addDays(new Date(), 14),
  },
}

export const Interactive: Story = {
  render: function Render() {
    const [date, setDate] = useState<DateRange | undefined>({
      from: new Date(),
      to: addDays(new Date(), 5),
    })

    return (
      <div className="w-[300px] space-y-4">
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium">Interactive Range Picker</label>
          <DateRangePicker date={date} setDate={setDate} />
        </div>
        <div className="text-sm border p-2 rounded bg-slate-50 space-y-1">
          <p>From: {date?.from ? date.from.toDateString() : 'None'}</p>
          <p>To: {date?.to ? date.to.toDateString() : 'None'}</p>
        </div>
      </div>
    )
  },
}
