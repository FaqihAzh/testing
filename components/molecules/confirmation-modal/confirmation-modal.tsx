'use client'

import React from 'react'

import { AlertTriangle, CheckCircle, Info, Trash2 } from 'lucide-react'

import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from '@/components/atoms'
import { useMediaQuery } from '@/hooks/use-media-query'
import { cn } from '@/lib'

export type ConfirmationVariant = 'default' | 'destructive' | 'warning' | 'info' | 'success'

interface ConfirmationModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description?: string
  variant?: ConfirmationVariant
  confirmText?: string
  cancelText?: string
  onConfirm: () => void | Promise<void>
  isLoading?: boolean
  icon?: React.ReactNode
}

const variantStyles: Record<
  ConfirmationVariant,
  {
    icon: React.ComponentType<{ className?: string }>
    iconColor: string
    bgColor: string
    confirmButtonVariant: 'default' | 'destructive' | 'warning' | 'success' | 'outline'
  }
> = {
  default: {
    icon: Info,
    iconColor: 'text-primary',
    bgColor: 'bg-primary/10',
    confirmButtonVariant: 'default',
  },
  destructive: {
    icon: Trash2,
    iconColor: 'text-error',
    bgColor: 'bg-error/10',
    confirmButtonVariant: 'destructive',
  },
  warning: {
    icon: AlertTriangle,
    iconColor: 'text-warning',
    bgColor: 'bg-warning/10',
    confirmButtonVariant: 'warning',
  },
  info: {
    icon: Info,
    iconColor: 'text-info',
    bgColor: 'bg-info/10',
    confirmButtonVariant: 'default',
  },
  success: {
    icon: CheckCircle,
    iconColor: 'text-success',
    bgColor: 'bg-success/10',
    confirmButtonVariant: 'success',
  },
}

export function ConfirmationModal({
  open,
  onOpenChange,
  title,
  description,
  variant = 'default',
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  onConfirm,
  isLoading = false,
  icon,
}: ConfirmationModalProps) {
  const isDesktop = useMediaQuery('(min-width: 768px)')
  const { icon: DefaultIcon, iconColor, bgColor, confirmButtonVariant } = variantStyles[variant]
  const IconComponent = icon || <DefaultIcon className={cn('h-6 w-6', iconColor)} />

  const handleConfirm = async () => {
    await onConfirm()
  }

  if (isDesktop) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-[425px] w-full">
          <DialogHeader className="flex flex-col items-center text-center sm:text-center">
            <div
              className={cn(
                'mb-4 flex h-12 w-12 items-center justify-center rounded-full',
                bgColor,
              )}
            >
              {IconComponent}
            </div>
            <DialogTitle className="text-xl">{title}</DialogTitle>
            {description && (
              <DialogDescription className="text-center">{description}</DialogDescription>
            )}
          </DialogHeader>
          <DialogFooter className="w-full flex justify-center mt-6 sm:justify-center sm:space-x-4">
            <Button
              variant="secondary"
              onClick={() => onOpenChange(false)}
              disabled={isLoading}
              className="w-full! sm:w-auto"
            >
              {cancelText}
            </Button>
            <Button
              variant={confirmButtonVariant}
              onClick={handleConfirm}
              isLoading={isLoading}
              className="w-full! sm:w-auto"
            >
              {confirmText}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent>
        <div className="mx-auto w-full max-w-sm">
          <DrawerHeader className="flex flex-col items-center text-center">
            <div
              className={cn(
                'mb-4 flex h-12 w-12 items-center justify-center rounded-full',
                bgColor,
              )}
            >
              {IconComponent}
            </div>
            <DrawerTitle className="text-xl">{title}</DrawerTitle>
            {description && (
              <DrawerDescription className="text-center">{description}</DrawerDescription>
            )}
          </DrawerHeader>
          <DrawerFooter className="pt-4 pb-8">
            <Button
              variant={confirmButtonVariant}
              onClick={handleConfirm}
              isLoading={isLoading}
              className="w-full"
            >
              {confirmText}
            </Button>
            <Button
              variant="secondary"
              onClick={() => onOpenChange(false)}
              disabled={isLoading}
              className="w-full"
            >
              {cancelText}
            </Button>
          </DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
  )
}
