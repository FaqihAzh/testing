'use client'

import { useState } from 'react'

import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, X } from 'lucide-react'

import { Button, Checkbox, Input, Typography } from '@/components/atoms'
import { Badge } from '@/components/atoms/badge'
import { cn } from '@/lib'

export interface SelectBoxOption {
  label: string
  value: string
  icon?: React.ComponentType<{ className?: string }>
}

export interface SelectBoxProps {
  title?: string
  options: SelectBoxOption[]
  selectedValues: string[]
  onChange: (values: string[]) => void
  placeholder?: string
  searchPlaceholder?: string
  className?: string
  error?: string
}

export function SelectBox({
  title,
  options,
  selectedValues,
  onChange,
  placeholder = 'Select options',
  searchPlaceholder,
  className,
  error,
}: SelectBoxProps) {
  const [open, setOpen] = useState(false)
  const [searchValue, setSearchValue] = useState('')

  const handleSelect = (optionValue: string) => {
    const newSelectedValues = selectedValues.includes(optionValue)
      ? selectedValues.filter((v) => v !== optionValue)
      : [...selectedValues, optionValue]
    onChange(newSelectedValues)
  }

  const handleReset = () => {
    onChange([])
    setSearchValue('')
  }

  const filteredOptions = options.filter((option) =>
    option.label.toLowerCase().includes(searchValue.toLowerCase()),
  )

  return (
    <div className={cn('relative inline-block w-full', className)}>
      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
        <Button
          type="button"
          onClick={() => setOpen(!open)}
          variant="outline"
          className={cn(
            'w-full h-10 justify-between hover:bg-bg-primary border-border-secondary',
            error && 'border-error ring-1 ring-error',
          )}
        >
          <div className="flex items-center gap-2 truncate">
            <span className="text-sm font-normal text-text-muted">{title || placeholder}</span>

            {selectedValues.length > 0 && (
              <>
                <div className="h-4 w-px" />
                <Badge variant="info" className="rounded-sm px-1 font-normal lg:hidden">
                  {selectedValues.length}
                </Badge>
                <div className="hidden space-x-1 lg:flex">
                  {selectedValues.length > 1 ? (
                    <Badge variant="info" className="rounded-md px-2 font-medium">
                      {selectedValues.length} selected
                    </Badge>
                  ) : (
                    options
                      .filter((option) => selectedValues.includes(option.value))
                      .map((option) => (
                        <Badge key={option.value} className="rounded-sm px-1 font-normal">
                          {option.label}
                        </Badge>
                      ))
                  )}
                </div>
              </>
            )}
          </div>

          <div className="flex items-center gap-2">
            {selectedValues.length > 0 && (
              <X
                className="h-4 w-4 shrink-0 opacity-50 hover:opacity-100 cursor-pointer"
                onClick={(e) => {
                  e.stopPropagation()
                  handleReset()
                }}
              />
            )}
            <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}>
              <ChevronDown className="h-4 w-4 shrink-0 opacity-50" />
            </motion.div>
          </div>
        </Button>
      </motion.div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="fixed inset-0 z-40"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.95 }}
              transition={{ duration: 0.2, type: 'spring', stiffness: 300, damping: 20 }}
              className="absolute right-0 top-full mt-2 w-80 max-h-96 rounded-lg border border-border-primary bg-bg-primary shadow-lg z-50"
            >
              <div className="sticky top-0 border-b border-border-primary bg-bg-primary px-4 py-3 flex items-center justify-between">
                <Typography variant="h3" className="font-semibold text-sm">
                  {title || placeholder}
                </Typography>
                <Button
                  variant="unstyled"
                  onClick={() => setOpen(false)}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>

              <div className="px-4 py-3 border-b border-border-primary">
                <Input
                  type="text"
                  placeholder={searchPlaceholder || `Search ${title || 'options'}...`}
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-md border border-border-primary bg-background placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>

              <div className="space-y-0 max-h-48 overflow-y-auto p-2">
                {filteredOptions.length > 0 ? (
                  filteredOptions.map((option) => {
                    const isSelected = selectedValues.includes(option.value)
                    return (
                      <motion.div
                        key={option.value}
                        layout
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        transition={{ duration: 0.15 }}
                        className="flex items-center gap-3 p-2 rounded-md hover:bg-accent cursor-pointer transition-colors"
                        onClick={() => handleSelect(option.value)}
                      >
                        <Checkbox
                          checked={isSelected}
                          onChange={() => handleSelect(option.value)}
                          className="cursor-pointer"
                        />
                        {option.icon && <option.icon className="h-4 w-4 text-muted-foreground" />}
                        <span className="text-sm text-foreground">{option.label}</span>
                      </motion.div>
                    )
                  })
                ) : (
                  <Typography
                    variant="p"
                    className="text-xs text-muted-foreground text-center py-4"
                  >
                    No options found
                  </Typography>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
