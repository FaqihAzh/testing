import { ReactNode } from 'react'

import { type VariantProps, cva } from 'class-variance-authority'
import { Info } from 'lucide-react'

import { cn } from '@/lib'

const infoBannerVariants = cva('rounded-lg p-4 flex gap-3 border', {
  variants: {
    variant: {
      default: 'bg-warning-bg border-warning text-risk-moderate',
      info: 'bg-info-bg border-info text-info',
      destructive: 'bg-error-bg border-error text-error',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

interface InfoBannerProps extends VariantProps<typeof infoBannerVariants> {
  children: ReactNode
  title?: string
  className?: string
}

export function InfoBanner({
  children,
  title = 'Informasi Penting',
  className,
  variant,
}: InfoBannerProps) {
  return (
    <div className={cn(infoBannerVariants({ variant }), className)}>
      <Info className="size-5 shrink-0 mt-0.5" />
      <div className="text-sm leading-relaxed">
        {title && <span className="font-semibold block mb-1">{title}</span>}
        {children}
      </div>
    </div>
  )
}
