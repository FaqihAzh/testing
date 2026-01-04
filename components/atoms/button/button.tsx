import * as React from 'react'

import { Slot } from '@radix-ui/react-slot'
import { type VariantProps, cva } from 'class-variance-authority'
import { Loader2 } from 'lucide-react'

import { cn } from '@/lib'

const buttonVariants = cva(
  'cursor-pointer inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 select-none transition-all duration-200 ease-in-out hover:scale-[1.01] active:scale-[0.99] transform-gpu antialiased',
  {
    variants: {
      variant: {
        default:
          'bg-gradient-to-b from-primary to-primary-accent text-white font-semibold hover:bg-primary shadow-box-md rounded-lg',
        destructive:
          'bg-destructive-foreground hover:bg-destructive-foreground/90 shadow-sm text-white',
        outline:
          'border border-text-secondary bg-transparent hover:bg-text-primary hover:text-white font-semibold',
        secondary:
          'bg-block-border text-blockforeground hover:bg-secondary-foreground/80 shadow-sm',
        ghost: 'hover:bg-accent hover:text-accent-foreground',
        link: 'text-primary underline-offset-4 hover:underline hover:scale-100',
        warning: 'bg-warning-foreground text-white hover:bg-warning-foreground/90 shadow-sm',
        success: 'bg-success-foreground text-white hover:bg-success-foreground/90 shadow-sm',
        unstyled:
          'p-0 h-auto w-auto bg-transparent border-none shadow-none hover:scale-100 active:scale-100 rounded-none ring-0 focus-visible:ring-0 ring-offset-0',
        multiline: 'inline-flex items-start justify-between text-left whitespace-normal',
      },
      size: {
        default: 'h-10 px-4 py-2',
        sm: 'h-9 rounded-md px-3',
        lg: 'h-11 rounded-md px-8',
        icon: 'h-10 w-10',
        'icon-sm': 'h-8 w-8',
        'icon-lg': 'h-12 w-12',
        none: '',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
    isLoading?: boolean
    leftIcon?: React.ReactNode
    rightIcon?: React.ReactNode
    'aria-label'?: string
  }

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      isLoading = false,
      leftIcon,
      rightIcon,
      children,
      disabled,
      'aria-label': ariaLabel,
      ...props
    },
    ref,
  ) => {
    const Comp = asChild ? Slot : 'button'

    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        disabled={isLoading || disabled}
        tabIndex={isLoading || disabled ? -1 : undefined}
        aria-label={ariaLabel}
        {...props}
      >
        {ariaLabel && <span className="sr-only">{ariaLabel}</span>}

        {isLoading && <Loader2 aria-hidden="true" className="h-4 w-4 mr-2 animate-spin" />}

        {!isLoading && leftIcon && (
          <span aria-hidden="true" className="mr-2 inline-flex">
            {leftIcon}
          </span>
        )}

        {children}

        {!isLoading && rightIcon && (
          <span aria-hidden="true" className="ml-2 inline-flex">
            {rightIcon}
          </span>
        )}
      </Comp>
    )
  },
)

Button.displayName = 'Button'

export { Button, buttonVariants }
