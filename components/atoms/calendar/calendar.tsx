'use client'

import * as React from 'react'
import { DayPicker } from 'react-day-picker'

import { ChevronLeft, ChevronRight } from 'lucide-react'

import { cn } from '@/lib'

export type CalendarProps = React.ComponentProps<typeof DayPicker>

export function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  ...props
}: CalendarProps) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn('p-3', className)}
      classNames={{
        months: 'flex flex-col sm:flex-row gap-y-4 sm:gap-x-4',

        month: 'space-y-4',

        month_caption: 'flex justify-center items-center relative h-9 mb-2',
        caption_label: 'text-sm font-medium text-text-primary -mt-2',

        nav: 'flex items-center justify-between absolute inset-x-0 px-4 pointer-events-none',
        button_previous: cn(
          'h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100 pointer-events-auto z-10',
          'inline-flex items-center justify-center rounded-sm',
          'hover:bg-bg-secondary hover:text-text-primary',
        ),
        button_next: cn(
          'h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100 pointer-events-auto z-10',
          'inline-flex items-center justify-center rounded-sm',
          'hover:bg-bg-secondary hover:text-text-primary',
        ),

        month_grid: 'w-full border-collapse space-y-1 ',

        weekdays: 'flex',
        weekday:
          'text-text-secondary mb-1 font-medium! rounded-md w-8 font-normal text-xs! text-center mr-1',

        week: 'flex w-full mt-1',

        day: 'h-8 w-8 text-center text-xs p-0 mr-1 relative [&:has([aria-selected])]:bg-primary-light first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20 text-text-primary font-medium!',
        day_button: cn(
          'h-8 w-8 p-0 font-normal aria-selected:opacity-100',
          'inline-flex items-center justify-center rounded-md',
          'hover:bg-primary/50 hover:text-white hover:rounded-md',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
        ),

        today: 'text-text-white bg-badge-orange/90 hover:bg-transparent rounded-md font-bold',
        selected:
          'bg-action-primary text-text-white rounded-md hover:bg-action-primary-hover hover:text-text-white focus:bg-action-primary focus:text-text-white font-bold',
        outside:
          'day-outside text-text-muted opacity-50 aria-selected:bg-primary-light/50 aria-selected:text-text-muted aria-selected:opacity-30 font-normal',
        disabled: 'text-text-muted opacity-50 font-normal',
        range_middle:
          'aria-selected:bg-info-bg aria-selected:text-text-primary aria-selected:rounded-md',
        range_start: 'bg-action-primary! text-text-white rounded-md',
        range_end: 'bg-action-primary! rounded-md text-text-white',
        hidden: 'invisible',

        ...classNames,
      }}
      components={{
        Chevron: ({ orientation }) => {
          const Icon = orientation === 'left' ? ChevronLeft : ChevronRight
          return <Icon className="h-4 w-4" />
        },
      }}
      {...props}
    />
  )
}
