import * as React from 'react'
import { DateRange } from 'react-day-picker'

import { format } from 'date-fns'
import { Calendar as CalendarIcon } from 'lucide-react'

import {
  Button,
  Calendar,
  Label,
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/atoms'
import { cn } from '@/lib'

interface DateRangePickerProps {
  date?: DateRange
  setDate: (date?: DateRange) => void
  placeholder?: string
  className?: string
  label?: string
  error?: string
  helperText?: string
  disabled?: boolean
  required?: boolean
  /**
   * The id of the button element, useful for labels
   */
  id?: string
  minDate?: Date
  maxDate?: Date
}

export function DateRangePicker({
  className,
  date,
  setDate,
  placeholder = 'Pick a date range',
  label,
  error,
  helperText,
  disabled,
  required,
  id,
  minDate,
  maxDate,
}: DateRangePickerProps) {
  const generatedId = React.useId()
  const inputId = id || generatedId

  const disabledDays = [
    minDate ? { before: minDate } : undefined,
    maxDate ? { after: maxDate } : undefined,
  ].filter(Boolean) as React.ComponentProps<typeof Calendar>['disabled']

  return (
    <div className={cn('grid gap-1.5', className)}>
      {label && (
        <Label htmlFor={inputId} className={cn('gap-1', error && 'text-risk-high')}>
          {label}
          {required && <span className="text-risk-high ml-1">*</span>}
        </Label>
      )}
      <Popover>
        <PopoverTrigger asChild>
          <Button
            id={inputId}
            disabled={disabled}
            variant={'outline'}
            className={cn(
              'w-[300px] justify-start text-left font-normal border border-border-primary bg-bg-primary h-10 px-3 py-2 hover:bg-bg-primary hover:text-text-primary',
              !date && 'text-text-secondary',
              error && 'border-risk-high focus-visible:ring-risk-high',
            )}
          >
            <CalendarIcon className="mr-2 h-4 w-4" />
            {date?.from ? (
              date.to ? (
                <>
                  {format(date.from, 'LLL dd, y')} - {format(date.to, 'LLL dd, y')}
                </>
              ) : (
                format(date.from, 'LLL dd, y')
              )
            ) : (
              <span>{placeholder}</span>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            initialFocus
            mode="range"
            defaultMonth={date?.from}
            selected={date}
            onSelect={setDate}
            numberOfMonths={2}
            disabled={disabledDays}
          />
        </PopoverContent>
      </Popover>
      {error ? (
        <p className="text-xs text-risk-high font-medium">{error}</p>
      ) : helperText ? (
        <p className="text-xs text-text-secondary">{helperText}</p>
      ) : null}
    </div>
  )
}
