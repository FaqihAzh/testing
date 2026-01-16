'use client'

import { useState } from 'react'

import { CheckCircle, ChevronDown, Search } from 'lucide-react'

import {
  Button,
  Label,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Typography,
} from '@/components/atoms'
import { cn } from '@/lib'

export interface SelectOption {
  label: string
  value: string
  description?: string
}

export interface ComboboxProps {
  label: string
  options: (string | SelectOption)[]
  value: string
  onChange: (value: string) => void
  onSearchChange?: (search: string) => void
  placeholder?: string
  searchPlaceholder?: string
  error?: string
  disabled?: boolean
  required?: boolean
  className?: string
  showSearch?: boolean
}

export function Combobox({
  label,
  options,
  value,
  onChange,
  placeholder = 'Pilih opsional...',
  searchPlaceholder,
  error,
  disabled = false,
  required = false,
  className,
  showSearch = true,
}: ComboboxProps) {
  const [open, setOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const normalizedOptions: SelectOption[] = options.map((opt) =>
    typeof opt === 'string' ? { label: opt, value: opt } : opt,
  )

  const filteredOptions = normalizedOptions.filter(
    (option) =>
      option.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (option.description && option.description.toLowerCase().includes(searchQuery.toLowerCase())),
  )

  const selectedOption = normalizedOptions.find((opt) => opt.value === value)
  const displayValue = selectedOption ? selectedOption.label : ''

  return (
    <div className={cn('space-y-2', className)}>
      <Label required={required} className="mb-2 block">
        {label}
      </Label>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            type="button"
            variant="outline"
            role="combobox"
            disabled={disabled}
            className={cn(
              'w-full justify-between h-10 px-3 transition-all text-left font-normal border border-border-primary bg-bg-primary hover:bg-bg-primary hover:text-text-secondary',
              !displayValue && 'text-text-secondary',
              error && 'border-error ring-1 ring-error',
            )}
          >
            <span className="truncate">{displayValue || placeholder}</span>
            <ChevronDown className="ml-2 size-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent
          className="w-[var(--radix-popover-trigger-width)] min-w-[var(--radix-popover-trigger-width)] p-1 border border-border-primary overflow-hidden shadow-md"
          align="start"
        >
          {showSearch && (
            <div className="flex items-center border-b border-border-primary px-3 py-2 sticky top-0 bg-bg-primary z-10">
              <Search className="mr-2 h-4 w-4 shrink-0 opacity-50" />
              <input
                className="flex h-8 w-full bg-transparent py-3 text-sm outline-none placeholder:text-text-secondary"
                placeholder={searchPlaceholder || `Cari ${label.toLowerCase()}...`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          )}
          <div className="max-h-60 overflow-y-auto p-1 space-y-1">
            {filteredOptions.map((option) => {
              const isSelected = value === option.value
              return (
                <Button
                  key={option.value}
                  type="button"
                  variant="multiline"
                  className={cn(
                    'w-full justify-start font-normal px-2.5 h-auto py-2 whitespace-normal text-left text-sm',
                    isSelected && 'bg-success-bg text-text-primary font-medium',
                  )}
                  onClick={() => {
                    onChange(option.value)
                    setOpen(false)
                  }}
                >
                  <div className="flex flex-col items-start gap-0.5 w-full">
                    <span className="flex-1 w-full">{option.label}</span>
                    {option.description && (
                      <span className="text-[10px] opacity-60 font-medium w-full">
                        {option.description}
                      </span>
                    )}
                  </div>
                  {isSelected && <CheckCircle className="ml-2 size-4 text-primary shrink-0" />}
                </Button>
              )
            })}
            {filteredOptions.length === 0 && (
              <div className="py-6 text-center text-sm text-text-secondary">Tidak ditemukan.</div>
            )}
          </div>
        </PopoverContent>
      </Popover>
      {error && (
        <Typography variant="p" className="text-xs font-medium text-error">
          {error}
        </Typography>
      )}
    </div>
  )
}
