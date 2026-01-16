'use client'

import { useState } from 'react'

import { Bell, Menu, UserLock } from 'lucide-react'

import { Button, Typography } from '@/components/atoms'
import { Avatar } from '@/components/atoms/avatar/avatar'
import { useBreadcrumbs } from '@/hooks'
import { ROLES } from '@/lib'

import { HeaderActions } from './header-actions'
import { HeaderBreadcrumbs } from './header-breadcrumbs'
import { MobileRoleDrawer } from './mobile-role-drawer'
import { MobileUserDrawer } from './mobile-user-drawer'
import { UserDropdown } from './user-dropdown'

interface HeaderProps {
  onMenuClick?: () => void
}

export function Header({ onMenuClick }: HeaderProps) {
  const breadcrumbs = useBreadcrumbs()
  const [currentRole, setCurrentRole] = useState('admin')
  const [userDrawerOpen, setUserDrawerOpen] = useState(false)
  const [roleDrawerOpen, setRoleDrawerOpen] = useState(false)

  return (
    <>
      <header className="h-16 border-b border-border-primary bg-white px-4 md:px-6">
        <div className="flex h-full w-full items-center justify-between gap-3">
          <div className="flex items-center gap-3 md:hidden">
            <Button
              variant="unstyled"
              size="none"
              onClick={onMenuClick}
              className="text-text-secondary hover:bg-idebar-hover"
            >
              <Menu size={22} className="hover:text-primary" />
            </Button>

            <div className="flex items-center gap-2 ">
              <div className="hidden md:flex items-center justify-center rounded-lg shrink-0 w-7 h-7 bg-linear-to-b from-primary to-primary-dark shadow-md">
                <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
                  <path
                    d="M9 1.5L2.25 5.25V11.25C2.25 14.565 5.985 16.875 9 16.875C12.015 16.875 15.75 14.565 15.75 11.25V5.25L9 1.5Z"
                    stroke="white"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M6.75 9L8.25 10.5L11.25 7.5"
                    stroke="white"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <Typography variant="h4" className="text-text-primary text-base font-semibold">
                CSMS
              </Typography>
            </div>
          </div>

          {/* Desktop: Breadcrumbs */}
          <div className="hidden lg:block w-1/3">
            <HeaderBreadcrumbs breadcrumbs={breadcrumbs} />
          </div>

          {/* Actions */}
          <div className="flex w-full items-center justify-end gap-2">
            {/* Desktop Actions */}
            <div className="hidden md:flex items-center gap-3">
              <HeaderActions
                roles={ROLES}
                currentRole={currentRole}
                onRoleChange={setCurrentRole}
              />
              <div className="h-8 w-px bg-border-primary mx-2" />
              <UserDropdown />
            </div>

            {/* Mobile Actions */}
            <div className="flex md:hidden items-center gap-4">
              {/* Notification */}
              <Button variant="unstyled" size="none" className="relative">
                <Bell size={21} className="text-text-primary" />
              </Button>

              {/* Role Switcher */}
              <Button variant="unstyled" size="none" onClick={() => setRoleDrawerOpen(true)}>
                <UserLock size={21} className="text-text-primary" />
              </Button>

              {/* User Avatar */}
              <Button
                variant="unstyled"
                size="none"
                className="p-0"
                onClick={() => setUserDrawerOpen(true)}
              >
                <Avatar fallback="A" size="sm" className="rounded-full" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawers */}
      <MobileUserDrawer isOpen={userDrawerOpen} onClose={() => setUserDrawerOpen(false)} />
      <MobileRoleDrawer
        isOpen={roleDrawerOpen}
        onClose={() => setRoleDrawerOpen(false)}
        roles={ROLES}
        currentRole={currentRole}
        onRoleChange={setCurrentRole}
      />
    </>
  )
}
