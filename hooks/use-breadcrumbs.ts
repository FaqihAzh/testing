'use client'

import { usePathname } from 'next/navigation'

import { generateBreadcrumbs } from '@/lib'

export function useBreadcrumbs() {
  const pathname = usePathname()
  return generateBreadcrumbs(pathname)
}
