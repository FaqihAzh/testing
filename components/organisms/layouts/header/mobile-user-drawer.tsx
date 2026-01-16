'use client'

import { LogOut, Mail, Settings, ShieldCheck } from 'lucide-react'

import {
  Button,
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from '@/components/atoms'
import { Avatar } from '@/components/atoms/avatar/avatar'

interface MobileUserDrawerProps {
  isOpen: boolean
  onClose: () => void
}

export function MobileUserDrawer({ isOpen, onClose }: MobileUserDrawerProps) {
  return (
    <Drawer open={isOpen} onOpenChange={onClose}>
      <DrawerContent className="h-auto max-h-[50%] overflow-hidden flex flex-col rounded-t-[24px] bg-white">
        <DrawerHeader className="border-b border-border-primary px-6 py-8">
          <div className="flex items-center gap-4">
            <div className="relative shrink-0">
              <Avatar
                fallback="A"
                size="lg"
                className="size-14 border-2 border-primary/10 shadow-sm"
              />
              <div className="absolute -bottom-1 -right-1 bg-success rounded-full p-1 border-2 border-white">
                <ShieldCheck className="size-2.5 text-white" />
              </div>
            </div>
            <div className="flex flex-col items-start min-w-0 text-left">
              <DrawerTitle className="text-lg font-bold tracking-tight text-text-primary truncate w-full">
                Administrator
              </DrawerTitle>
              <div className="flex items-center gap-1.5 mt-0.5">
                <Mail className="size-3 text-text-secondary" />
                <DrawerDescription className="text-xs font-medium text-text-secondary truncate">
                  admin@csms.gov.id
                </DrawerDescription>
              </div>
            </div>
          </div>
        </DrawerHeader>

        <div className="p-6 bg-white">
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="icon"
              className="size-12 shrink-0 border-border-primary hover:bg-secondary hover:text-text-primary transition-all"
              onClick={() => {
                onClose()
              }}
              aria-label="Pengaturan Akun"
            >
              <Settings className="size-5" />
            </Button>

            <Button
              variant="destructive"
              size="lg"
              className="flex-1 font-bold h-12"
              onClick={() => {
                onClose()
              }}
            >
              <LogOut className="mr-2 size-4" />
              Keluar
            </Button>
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  )
}
