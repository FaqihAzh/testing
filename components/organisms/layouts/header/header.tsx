'use client'

import { useState } from 'react'

import { useBreadcrumbs } from '@/hooks'

import { HeaderActions } from './header-actions'
import { HeaderBreadcrumbs } from './header-breadcrumbs'
import { UserDropdown } from './user-dropdown'

const ROLES = [
  { value: 'admin', label: 'ADMINISTRATOR' },
  { value: 'tim-prakualifikasi', label: 'TIM PRAKUALIFIKASI' },
  { value: 'pimpinan-unit', label: 'PIMPINAN UNIT' },
  { value: 'pejabat-pengendalian-k3l', label: 'PEJABAT PENGENDALIAN K3L' },
  { value: 'pimpinan-unit-induk', label: 'PIMPINAN UNIT INDUK' },
  { value: 'evp-k3l', label: 'EVP-K3L' },
  { value: 'pengawas-pekerjaan', label: 'PENGAWAS PEKERJAAN' },
  { value: 'pengawas-k3', label: 'PENGAWAS K3' },
  { value: 'k3l', label: 'K3L' },
  { value: 'admin-unit', label: 'ADMIN UNIT' },
]

export function Header() {
  const breadcrumbs = useBreadcrumbs()
  const [currentRole, setCurrentRole] = useState('admin')

  return (
    <header className="h-16 border-b border-input-border bg-white px-6">
      <div className="flex h-full items-center justify-between">
        <HeaderBreadcrumbs breadcrumbs={breadcrumbs} />

        <div className="flex items-center gap-3">
          <HeaderActions roles={ROLES} currentRole={currentRole} onRoleChange={setCurrentRole} />
          <div className="h-8 w-px bg-input-border mx-2" />
          <UserDropdown />
        </div>
      </div>
    </header>
  )
}
