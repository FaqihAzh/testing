import { Bell, Calendar } from 'lucide-react'

import { Badge, Button } from '@/components/atoms'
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
    month: 'short',
    day: 'numeric',
  })

  return (
    <div className="flex items-center gap-4">
      <div className="hidden items-center gap-2 lg:flex">
        <Calendar className="size-4 text-text-secondary" />
        <div className="text-xs text-text-secondary">{currentDate}</div>
      </div>

      <RoleSwitcher
        roles={roles}
        currentRole={currentRole}
        onRoleChange={onRoleChange}
        className="w-54 lg:w-64 max-w-full hover:border-primary"
      />

      <div className="relative inline-flex group">
        <Button
          variant="unstyled"
          size="none"
          className="rounded-md p-1.5 transition-colors hover:bg-bg-active-start hover:text-primary"
        >
          <Bell className="text-text-primary hover:text-primary" size={20} />
        </Button>
        <Badge
          variant="extreme"
          className="group-hover:scale-110 transition-all border-badge-red! bg-error! absolute -right-1 -top-1 flex h-3 min-w-3 items-center justify-center p-0 text-[10px]"
        />
      </div>
    </div>
  )
}
