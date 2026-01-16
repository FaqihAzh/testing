'use client'

import * as React from 'react'

import { type VariantProps, cva } from 'class-variance-authority'

import { cn } from '@/lib'

const badgeVariants = cva(
  'font-semibold inline-flex items-center justify-center rounded-full border px-3 py-1.5 text-xs leading-tight transition-colors select-none',
  {
    variants: {
      variant: {
        default: 'bg-primary-lighter text-primary hover:bg-primary-lighter/90 border-transparent',
        secondary:
          'border-text-secondary/50 bg-border-secondary/80 text-text-primary hover:bg-block-border/90',
        warning:
          'border-risk-moderate-border text-risk-moderate bg-risk-moderate-bg hover:bg-risk-moderate-bg/90',
        destructive:
          'border-risk-high-border text-risk-high bg-risk-high-bg hover:bg-risk-high-bg/90',
        veryHigh:
          'border-risk-high-border text-risk-extreme bg-risk-extreme-bg hover:bg-risk-extreme-bg/90',
        extreme:
          'border-risk-very-extreme-border text-white bg-risk-very-extreme-bg hover:bg-risk-very-extreme-bg/90',
        success: 'border-risk-low-border text-risk-low bg-risk-low-bg hover:bg-risk-low-bg/90',
        info: 'border-action-info/30 text-info bg-info-bg hover:bg-info-bg/90',
        outline:
          'border-text-secondary/90 bg-bg-secondary text-text-primary/80 hover:bg-bg-secondary/90',

        statOnProgress: 'text-status-dalam-penilaian bg-info-bg hover:bg-info-bg/90',
        statWaiting:
          'text-status-proses-swa bg-status-proses-swa-bg hover:bg-status-proses-swa-bg/90',
        statFinal: 'text-risk-low bg-risk-low-bg hover:bg-risk-low-bg/90',
        statClosed: 'text-risk-high bg-risk-high-bg hover:bg-risk-high-bg/90',
      },
    },
    compoundVariants: [
      {
        variant: ['statOnProgress', 'statWaiting', 'statFinal', 'statClosed'],
        className: 'border-transparent font-bold',
      },
    ],
    defaultVariants: {
      variant: 'default',
    },
  },
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {}

const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, variant, ...props }, ref) => (
    <div ref={ref} className={cn(badgeVariants({ variant }), className)} {...props} />
  ),
)
Badge.displayName = 'Badge'

export { Badge, badgeVariants }
