'use client'

import * as React from 'react'
import { Control, Controller, FieldValues, Path } from 'react-hook-form'

import { Check, Minus } from 'lucide-react'

import { Label } from '@/components/atoms'
import { cn } from '@/lib'

export interface CheckboxProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  'type' | 'onChange'
> {
  label?: string
  error?: string
  helperText?: string
  wrapperClassName?: string
  labelRequired?: boolean
  indeterminate?: boolean
  onChange?: (checked: boolean) => void
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      className,
      label,
      error,
      helperText,
      wrapperClassName,
      labelRequired,
      disabled,
      checked,
      indeterminate,
      onChange,
      id,
      ...props
    },
    ref,
  ) => {
    const inputRef = React.useRef<HTMLInputElement>(null)
    const checkboxId = React.useId()
    const generatedId = id ?? checkboxId
    const hasError = Boolean(error)

    React.useImperativeHandle(ref, () => inputRef.current!)

    React.useEffect(() => {
      if (inputRef.current) {
        inputRef.current.indeterminate = Boolean(indeterminate)
      }
    }, [indeterminate])

    return (
      <div className={cn('group flex flex-col', wrapperClassName)}>
        <div className="flex items-start gap-3">
          <div className="relative flex items-center h-5">
            <input
              ref={inputRef}
              id={generatedId}
              type="checkbox"
              disabled={disabled}
              checked={checked}
              onChange={(e) => onChange?.(e.target.checked)}
              aria-invalid={hasError}
              className="peer sr-only"
              {...props}
            />

            <div
              onClick={() => !disabled && inputRef.current?.click()}
              className={cn(
                'flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 border-border-primary bg-white transition-all duration-200',
                'peer-focus-visible:ring-2 peer-focus-visible:ring-primary/20 peer-focus-visible:ring-offset-2',
                'peer-checked:bg-primary peer-checked:border-primary',
                'peer-indeterminate:bg-primary peer-indeterminate:border-primary',
                'peer-disabled:cursor-not-allowed peer-disabled:opacity-50 peer-disabled:bg-gray-100',
                'cursor-pointer',
                hasError && 'border-error-bg peer-checked:bg-error-bg peer-checked:border-error',
                className,
              )}
            >
              {indeterminate ? (
                <Minus className="h-3.5 w-3.5 text-white animate-in zoom-in-50" />
              ) : (
                <Check
                  className={cn(
                    'h-3.5 w-3.5 text-white transition-all duration-200 scale-0 opacity-0',
                    checked && 'scale-100 opacity-100',
                  )}
                />
              )}
            </div>
          </div>

          {label && (
            <div className="flex flex-col min-w-0">
              <Label
                htmlFor={generatedId}
                required={labelRequired}
                disabled={disabled}
                className="cursor-pointer font-medium leading-5 select-none"
              >
                {label}
              </Label>
              {helperText && !error && (
                <p className="mt-1 text-xs text-text-secondary leading-relaxed">{helperText}</p>
              )}
            </div>
          )}
        </div>

        {error && (
          <p className="mt-1.5 ml-8 text-xs font-medium text-error-bg animate-in fade-in slide-in-from-top-1">
            {error}
          </p>
        )}
      </div>
    )
  },
)

Checkbox.displayName = 'Checkbox'

export interface CheckboxOption {
  value: string
  label: string
  disabled?: boolean
}

export interface CheckboxGroupProps {
  label?: string
  options: CheckboxOption[]
  value?: string[]
  onChange?: (values: string[]) => void
  error?: string
  helperText?: string
  wrapperClassName?: string
  labelRequired?: boolean
  disabled?: boolean
  orientation?: 'vertical' | 'horizontal'
}

export const CheckboxGroup = ({
  label,
  options,
  value = [],
  onChange,
  error,
  helperText,
  wrapperClassName,
  labelRequired,
  disabled,
  orientation = 'vertical',
}: CheckboxGroupProps) => {
  const groupId = React.useId()
  const hasError = Boolean(error)

  const toggleValue = (val: string, checked: boolean) => {
    if (!onChange) return
    onChange(checked ? [...value, val] : value.filter((v) => v !== val))
  }

  return (
    <div className={cn('w-full', wrapperClassName)}>
      {label && (
        <Label
          required={labelRequired}
          disabled={disabled}
          className="mb-3 block text-sm font-bold"
          id={groupId}
        >
          {label}
        </Label>
      )}

      <div
        role="group"
        aria-labelledby={label ? groupId : undefined}
        className={cn(
          'flex gap-3',
          orientation === 'vertical' ? 'flex-col' : 'flex-row flex-wrap gap-x-6',
        )}
      >
        {options.map((option) => (
          <Checkbox
            key={option.value}
            label={option.label}
            checked={value.includes(option.value)}
            disabled={disabled || option.disabled}
            onChange={(checked) => toggleValue(option.value, checked)}
          />
        ))}
      </div>

      {hasError && <p className="mt-2 text-xs font-medium text-error">{error}</p>}

      {helperText && !hasError && <p className="mt-2 text-xs text-text-secondary">{helperText}</p>}
    </div>
  )
}

interface RHFCheckboxProps<T extends FieldValues> extends Omit<
  CheckboxProps,
  'checked' | 'onChange'
> {
  name: Path<T>
  control: Control<T>
}

export const RHFCheckbox = <T extends FieldValues = FieldValues>({
  name,
  control,
  ...props
}: RHFCheckboxProps<T>) => (
  <Controller
    name={name}
    control={control}
    render={({ field, fieldState }) => (
      <Checkbox
        {...props}
        checked={field.value}
        onChange={field.onChange}
        error={fieldState.error?.message}
      />
    )}
  />
)

interface RHFCheckboxGroupProps<T extends FieldValues> extends Omit<
  CheckboxGroupProps,
  'value' | 'onChange'
> {
  name: Path<T>
  control: Control<T>
}

export const RHFCheckboxGroup = <T extends FieldValues = FieldValues>({
  name,
  control,
  ...props
}: RHFCheckboxGroupProps<T>) => (
  <Controller
    name={name}
    control={control}
    render={({ field, fieldState }) => (
      <CheckboxGroup
        {...props}
        value={field.value ?? []}
        onChange={field.onChange}
        error={fieldState.error?.message}
      />
    )}
  />
)
