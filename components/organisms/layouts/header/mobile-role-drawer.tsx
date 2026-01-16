'use client'

import { useState } from 'react'

import { CheckCircle, ShieldCheck } from 'lucide-react'

import {
  Button,
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  Typography,
} from '@/components/atoms'
import { cn } from '@/lib'

interface Role {
  value: string
  label: string
}

interface MobileRoleDrawerProps {
  isOpen: boolean
  onClose: () => void
  roles: Role[]
  currentRole: string
  onRoleChange: (role: string) => void
}

export function MobileRoleDrawer({
  isOpen,
  onClose,
  roles,
  currentRole,
  onRoleChange,
}: MobileRoleDrawerProps) {
  const [selectedRole, setSelectedRole] = useState(currentRole)

  const handleApply = () => {
    onRoleChange(selectedRole)
    onClose()
  }

  return (
    <Drawer open={isOpen} onOpenChange={onClose}>
      <DrawerContent className="max-h-[65vh]">
        <DrawerHeader className="border-b border-border-primary pb-4">
          <DrawerTitle className="text-lg font-semibold">Pilih Hak Akses</DrawerTitle>
          <DrawerDescription className="text-sm text-text-muted">
            Pilih role yang ingin Anda gunakan
          </DrawerDescription>
        </DrawerHeader>

        <div className="p-4 max-h-[60vh] overflow-y-auto space-y-1">
          {roles.map((role) => {
            const isSelected = selectedRole === role.value

            return (
              <Button
                key={role.value}
                variant="ghost"
                onClick={() => setSelectedRole(role.value)}
                className={cn(
                  'w-full justify-start h-auto py-3.5 px-4 rounded-lg transition-all',
                  isSelected && 'bg-primary/10 hover:bg-primary/15',
                )}
              >
                <div className="flex items-center gap-3 w-full">
                  {isSelected ? (
                    <CheckCircle className="size-5 shrink-0 text-primary" />
                  ) : (
                    <ShieldCheck className="size-5 shrink-0 text-text-muted" />
                  )}
                  <Typography
                    variant="p"
                    className={cn(
                      'text-sm text-left',
                      isSelected ? 'font-semibold text-primary' : 'font-medium text-text-primary',
                    )}
                  >
                    {role.label}
                  </Typography>
                </div>
              </Button>
            )
          })}
        </div>

        <DrawerFooter className="border-t border-border-primary py-4 rounded-t-lg">
          <Button onClick={handleApply} className="w-full base font-semibold h-12">
            Terapkan
          </Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}
