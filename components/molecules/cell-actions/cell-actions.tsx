'use client'

import { Fragment, useState } from 'react'

import { Edit, Eye, LucideIcon, MoreHorizontal, Trash2 } from 'lucide-react'

import { Button } from '@/components/atoms'
import {
  ConfirmationModal,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/molecules'

export interface CellAction<T> {
  label: string
  icon: LucideIcon
  onClick: (data: T) => void
  variant?: 'default' | 'destructive'
  className?: string
  show?: boolean
  separator?: boolean
}

interface CellActionsProps<T> {
  data: T
  actions?: CellAction<T>[]
  onEdit?: (data: T) => void
  onDelete?: (data: T) => void
  onView?: (data: T) => void
  showEdit?: boolean
  showDelete?: boolean
  showView?: boolean
  deleteConfirmationTitle?: string
  deleteConfirmationDescription?: string
  deleteConfirmationConfirmText?: string
  deleteConfirmationCancelText?: string
}

export function CellActions<T extends { id: string }>({
  data,
  actions = [],
  onEdit,
  onDelete,
  onView,
  showEdit = true,
  showDelete = true,
  showView = false,
  deleteConfirmationTitle = 'Hapus Data?',
  deleteConfirmationDescription = 'Apakah Anda yakin ingin menghapus data ini? Tindakan ini tidak dapat dibatalkan.',
  deleteConfirmationConfirmText = 'Hapus',
  deleteConfirmationCancelText = 'Batal',
}: CellActionsProps<T>) {
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const defaultActions: CellAction<T>[] = []

  if (showView && onView) {
    defaultActions.push({
      label: 'Detail',
      icon: Eye,
      onClick: onView,
      variant: 'default',
      className: 'text-action-info',
    })
  }

  if (showEdit && onEdit) {
    defaultActions.push({
      label: 'Edit',
      icon: Edit,
      onClick: onEdit,
      variant: 'default',
      className: 'text-action-primary',
    })
  }

  if (showDelete && onDelete) {
    defaultActions.push({
      label: 'Delete',
      icon: Trash2,
      onClick: () => setShowDeleteModal(true),
      variant: 'destructive',
      separator: defaultActions.length > 0,
    })
  }

  const allActions = [...defaultActions, ...actions].filter((action) => action.show !== false)

  if (allActions.length === 0) return null

  const getActionStyles = (action: CellAction<T>) => {
    const isDestructive = action.variant === 'destructive'
    const isInfo = action.className?.includes('text-action-info')
    const isPrimary = action.className?.includes('text-action-primary')
    const isWarning = action.className?.includes('text-warning')

    let hoverClass = 'focus:bg-gray-100'
    let iconClass = ''

    if (isDestructive) {
      hoverClass = 'focus:bg-error-bg -mt-2'
      iconClass = 'text-error'
    } else if (isInfo) {
      iconClass = 'text-text-primary'
    } else if (isPrimary) {
      hoverClass = 'focus:bg-info-bg'
      iconClass = 'text-action-info'
    } else if (isWarning) {
      hoverClass = 'focus:bg-warning-bg'
      iconClass = 'text-warning'
    }

    return { hoverClass, iconClass }
  }

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="unstyled"
            size="icon"
            className="h-8 w-8 hover:bg-success-bg hover:text-text-primary rounded-lg"
            aria-label="Open actions menu"
          >
            <MoreHorizontal className="h-4 w-4" />
            <span className="sr-only">Open menu</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-40">
          {allActions.map((action, index) => {
            const { hoverClass, iconClass } = getActionStyles(action)
            return (
              <Fragment key={index}>
                {action.separator && <DropdownMenuSeparator />}
                <DropdownMenuItem
                  onClick={(e) => {
                    e.stopPropagation()
                    action.onClick(data)
                  }}
                  className={`cursor-pointer ${hoverClass} focus:text-text-primary ${
                    action.className || ''
                  }`}
                >
                  <action.icon className={`mr-2 h-4 w-4 ${iconClass}`} />
                  <span className="text-text-primary font-medium">{action.label}</span>
                </DropdownMenuItem>
              </Fragment>
            )
          })}
        </DropdownMenuContent>
      </DropdownMenu>

      {onDelete && (
        <ConfirmationModal
          open={showDeleteModal}
          onOpenChange={setShowDeleteModal}
          title={deleteConfirmationTitle}
          description={deleteConfirmationDescription}
          confirmText={deleteConfirmationConfirmText}
          cancelText={deleteConfirmationCancelText}
          variant="destructive"
          onConfirm={() => {
            onDelete(data)
            setShowDeleteModal(false)
          }}
        />
      )}
    </>
  )
}
