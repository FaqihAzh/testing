'use client'

import React from 'react'

import { Label, Typography } from '@/components/atoms'
import { cn } from '@/lib'

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  helperText?: string
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  wrapperClassName?: string
  labelRequired?: boolean
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      type = 'text',
      label,
      error,
      helperText,
      leftIcon,
      rightIcon,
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
          {leftIcon && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary">
              {leftIcon}
            </div>
          )}

          <input
            id={inputId}
            type={type}
            className={cn(
              'flex h-10 w-full rounded-md border border-border-primary bg-bg-primary px-3 py-2 text-sm ring-offset-bg-quaternary file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-text-primary placeholder:text-text-secondary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-border-primary focus-visible:ring-offset-0 disabled:cursor-not-allowed  disabled:border-border-secondary disabled:bg-bg-secondary',
              leftIcon && 'pl-12',
              rightIcon && 'pr-10',
              hasError && 'border-error focus-visible:ring-error',
              className,
            )}
            ref={ref}
            disabled={disabled}
            aria-invalid={hasError}
            aria-describedby={
              error ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined
            }
            {...props}
          />

          {rightIcon && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-muted">{rightIcon}</div>
          )}
        </div>

        {error && (
          <Typography
            variant="p"
            id={`${inputId}-error`}
            className="mt-1.5 text-xs font-medium text-error"
          >
            {error}
          </Typography>
        )}

        {helperText && !error && (
          <Typography
            variant="p"
            id={`${inputId}-helper`}
            className="mt-2 text-xs text-text-secondary"
          >
            {helperText}
          </Typography>
        )}
      </div>
    )
  },
)

Input.displayName = 'Input'

export { Input }
