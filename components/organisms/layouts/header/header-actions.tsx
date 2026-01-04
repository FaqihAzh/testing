import { Bell, Calendar } from 'lucide-react'

import { Button } from '@/components/atoms'
// import { Badge } from '@/components/atoms/badge'
import { RoleSwitcher } from '@/components/molecules/role-switcher/role-switcher'

interface HeaderActionsProps {
  roles: { value: string; label: string }[]
  currentRole: string
  onRoleChange: (role: string) => void
}

export function HeaderActions({ roles, currentRole, onRoleChange }: HeaderActionsProps) {
  const currentDate = new Date().toLocaleDateString('id-ID', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <div className="flex items-center gap-3">
      <div className="mr-4 hidden items-center gap-2 lg:flex">
        <Calendar className="size-4 text-text-secondary" />
        <div className="text-sm text-text-secondary">{currentDate}</div>
      </div>

      <RoleSwitcher
        roles={roles}
        currentRole={currentRole}
        onRoleChange={onRoleChange}
        className="w-64 max-w-full hover:border-primary"
      />

      <div className="relative inline-flex">
        <Button
          variant="unstyled"
          size="none"
          className="rounded-md p-2 transition-colors hover:bg-secondary-background"
        >
          <Bell className="text-text-primary" size={20} />
        </Button>
        {/* <Badge
          variant="extreme"
          className="absolute -right-1 -top-1 flex h-3 min-w-3 items-center justify-center p-0 text-[10px]"
        /> */}
      </div>
    </div>
  )
}
