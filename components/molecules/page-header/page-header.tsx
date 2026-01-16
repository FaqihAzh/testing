'use client'

import * as React from 'react'

import { Typography } from '@/components/atoms'
import { cn } from '@/lib'

interface PageHeaderProps {
  title: string
  description?: string
  actions?: React.ReactNode
  className?: string
}

export function PageHeader({ title, description, actions, className }: PageHeaderProps) {
  return (
    <div className={cn('flex flex-col bg-bg-primary p-5 md:p-6 gap-4 shadow-sm', className)}>
      <div className="flex flex-col md:flex-row justify-between items-end gap-4">
        <div className="space-y-2">
          <Typography variant="h2" className="font-bold">
            {title}
          </Typography>
          {description && (
            <Typography variant="p" className="text-text-secondary">
              {description}
            </Typography>
          )}
        </div>

        {actions && (
          <div className="flex flex-row-reverse w-full md:w-fit md:flex-row md:items-center gap-3 md:mb-1.5">
            {actions}
          </div>
        )}
      </div>
    </div>
  )
}
