import * as React from 'react'

import { format } from 'date-fns'
import { Calendar as CalendarIcon, X } from 'lucide-react'

import {
  Button,
  Calendar,
  Label,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Typography,
} from '@/components/atoms'
import { cn } from '@/lib'

interface DatePickerProps {
  date?: Date
  setDate: (date?: Date) => void
  placeholder?: string
  className?: string
  label?: string
  error?: string
  helperText?: string
  disabled?: boolean
  required?: boolean
  id?: string
  minDate?: Date
  maxDate?: Date
}

export function DatePicker({
  date,
  setDate,
  placeholder = 'Pilih tanggal',
  className,
  label,
  error,
  helperText,
  disabled,
  required,
  id,
  minDate,
  maxDate,
}: DatePickerProps) {
  const [open, setOpen] = React.useState(false)
  const generatedId = React.useId()
  const inputId = id || generatedId

  const handleSelect = (newDate?: Date) => {
    setDate(newDate)
    setOpen(false)
  }

  const clearDate = (e: React.MouseEvent) => {
    e.stopPropagation()
    setDate(undefined)
  }

  const disabledDays = [
    minDate ? { before: minDate } : undefined,
    maxDate ? { after: maxDate } : undefined,
  ].filter(Boolean) as React.ComponentProps<typeof Calendar>['disabled']

  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <Label htmlFor={inputId} className={cn('text-sm font-medium', error && 'text-red-500')}>
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </Label>
      )}

      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            id={inputId}
            disabled={disabled}
            variant={'outline'}
            className={cn(
              'scale-100! w-full justify-start text-left font-normal border border-border-primary bg-bg-primary h-10 px-3 py-2 hover:bg-bg-primary hover:text-text-primary',
              !date && 'text-text-secondary',
              className,
              error && 'border-red-500 focus-visible:ring-red-500',
            )}
          >
            <CalendarIcon className="mr-2 h-4 w-4 opacity-70" />
            <span className="flex-1 truncate">
              {date ? format(date, 'dd MMMM yyyy') : placeholder}
            </span>
            {date && !disabled && (
              <X
                className="ml-auto h-4 w-4 opacity-50 hover:opacity-100 transition-opacity"
                onClick={clearDate}
              />
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0 border-none shadow-xl" align="start">
          <Calendar
            mode="single"
            selected={date}
            onSelect={handleSelect}
            initialFocus
            disabled={disabledDays}
          />
        </PopoverContent>
      </Popover>

      {error ? (
        <Typography variant="p" className="text-[11px] text-risk-high font-medium">
          {error}
        </Typography>
      ) : helperText ? (
        <Typography variant="p" className="text-[11px] text-text-secondary">
          {helperText}
        </Typography>
      ) : null}
    </div>
  )
}
