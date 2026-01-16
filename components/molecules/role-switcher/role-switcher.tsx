'use client'

import { useState } from 'react'

import { CheckCircle, ChevronDown, ShieldCheck, User } from 'lucide-react'

import { Button, Popover, PopoverContent, PopoverTrigger, Typography } from '@/components/atoms'
import { cn } from '@/lib'

interface Role {
  value: string
  label: string
}

interface RoleSwitcherProps {
  roles: Role[]
  currentRole: string
  onRoleChange: (role: string) => void
  className?: string
}

export function RoleSwitcher({ roles, currentRole, onRoleChange, className }: RoleSwitcherProps) {
  const [open, setOpen] = useState(false)

  const handleSelect = (value: string) => {
    onRoleChange(value)
    setOpen(false)
  }

  const currentRoleLabel =
    roles.find((r) => r.value === currentRole)?.label || 'Pilih Hak Akses Role'

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild className="group">
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className={cn(
            'w-full  justify-between h-10 px-3 bg-white border-border-primary hover:bg-transparent transition-all',
            className,
          )}
        >
          <span className="flex items-center text-sm gap-2 font-medium text-text-primary">
            <div className="bg-primary/10 p-1 rounded-md">
              <User className="size-3.5 text-primary" />
            </div>
            <span className="truncate max-w-[180px]">{currentRoleLabel}</span>
          </span>
          <ChevronDown className="ml-2 size-4 shrink-0 text-text-secondary transition-transform duration-200 group-data-[state=open]:rotate-180" />
        </Button>
      </PopoverTrigger>

      <PopoverContent
        className="w-[280px] p-1 border border-border-primary shadow-xl rounded-xl"
        align="start"
      >
        <div className="px-3 py-3 mb-1 border-b border-border-primary/50 bg-gray-50/50 rounded-t-lg">
          <Typography
            variant="p"
            className="text-[10px] text-primary font-bold tracking-widest uppercase mb-0.5"
          >
            Switch Role
          </Typography>
          <Typography variant="p" className="text-xs font-semibold text-text-secondary">
            Pilih hak akses sistem
          </Typography>
        </div>

        <div className="max-h-60 overflow-y-auto px-1.5 py-1 space-y-1">
          {roles.map((role) => {
            const isSelected = currentRole === role.value

            return (
              <Button
                variant="unstyled"
                size="none"
                key={role.value}
                onClick={() => handleSelect(role.value)}
                className={cn(
                  'w-full flex items-center justify-start gap-3 px-3 py-2.5 text-sm rounded-lg transition-all group',
                  isSelected
                    ? 'bg-primary/5 text-primary font-bold'
                    : 'text-text-secondary hover:bg-gray-100 hover:text-text-primary',
                )}
              >
                <div className="relative flex items-center justify-center size-5 shrink-0">
                  {isSelected ? (
                    <CheckCircle className="size-4 text-primary animate-in zoom-in-50 duration-300" />
                  ) : (
                    <ShieldCheck className="size-4 text-text-secondary/40 group-hover:text-text-secondary transition-colors" />
                  )}
                </div>
                <span className="truncate">{role.label}</span>
              </Button>
            )
          })}
        </div>
      </PopoverContent>
    </Popover>
  )
}
