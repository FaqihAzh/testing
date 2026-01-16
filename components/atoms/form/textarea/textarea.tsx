'use client'

import * as React from 'react'

import { cn } from '@/lib/utils'

import { Label } from '../label'

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
  helperText?: string
  wrapperClassName?: string
  labelRequired?: boolean
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      className,
      label,
      error,
      helperText,
      wrapperClassName,
      labelRequired,
      disabled,
      id,
      ...props
    },
    ref,
  ) => {
    const generatedId = React.useId()
    const inputId = id || generatedId
    const hasError = !!error

    return (
      <div className={cn('w-full', wrapperClassName)}>
        {label && (
          <Label
            htmlFor={inputId}
            required={labelRequired}
            disabled={disabled}
            className="mb-2 block"
          >
            {label}
          </Label>
        )}
        <div className="relative">
          <textarea
            id={inputId}
            cols={30}
            data-slot="textarea"
            ref={ref}
            disabled={disabled}
            area-invalid={hasError}
            className={cn(
              'flex min-h-20 h-32 w-full rounded-md border border-border-primary bg-bg-primary px-3 py-2 text-sm ring-offset-bg-quaternary file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-text-primary placeholder:text-text-secondary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-border-primary focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50',
              hasError && 'border-error focus-visible:ring-error',

              className,
            )}
            {...props}
          />
        </div>

        {error && (
          <p id={`${inputId}-error`} className="mt-1.5 text-xs font-medium text-error">
            {error}
          </p>
        )}

        {helperText && !error && (
          <p id={`${inputId}-helper`} className="mt-1.5 text-xs font-medium text-text-secondary">
            {helperText}
          </p>
        )}
      </div>
    )
  },
)

Textarea.displayName = 'Textarea'

export { Textarea }
