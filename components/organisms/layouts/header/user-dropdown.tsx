import { ChevronDown, LogOut, Settings } from 'lucide-react'

import { Button } from '@/components/atoms'
import { Avatar } from '@/components/atoms/avatar/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/molecules'

export function UserDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild className="group">
        <Button
          variant="unstyled"
          size="none"
          className="flex items-center gap-2 rounded-lg px-2 py-1.5 transition-colors hover:bg-secondary-background"
        >
          <Avatar fallback="A" size="sm" />
          <div className="hidden flex-col items-start gap-1 md:flex">
            <span className="text-sm font-medium leading-tight text-text-primary">
              Administrator
            </span>
            <span className="text-xs text-text-secondary leading-tight">admin@csms.gov.id</span>
          </div>
          <ChevronDown className="size-4 text-text-secondary transition-transform duration-200 group-data-[state=open]:rotate-180" />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="w-56 border-border-primary px-3 py-2" align="end">
        <DropdownMenuLabel className="flex flex-col">
          Administrator
          <span className="text-xs font-normal text-text-secondary">admin@csms.gov.id</span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem className="cursor-pointer">
          <Settings className="mr-2 size-4" />
          <span>Pengaturan</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive" className="cursor-pointer">
          <LogOut className="mr-2 size-4" />
          <span>Keluar</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
