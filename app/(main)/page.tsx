'use client'

import * as React from 'react'
import { DateRange } from 'react-day-picker'

import { DatePicker, DateRangePicker } from '@/components/molecules'

export default function Home() {
  const [date, setDate] = React.useState<Date | undefined>()
  const [dateRange, setDateRange] = React.useState<DateRange | undefined>()

  return (
    <div className="p-4 space-y-4">
      <DatePicker date={date} setDate={setDate} />
      <DateRangePicker date={dateRange} setDate={setDateRange} />
    </div>
  )
}
