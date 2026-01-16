import { Metadata } from 'next'

import { HsePlanTemplate } from '@/components/templates'

export const metadata: Metadata = {
  title: 'HSE Plan - CSMS',
  description: 'Halaman untuk input HSE Plan.',
}

export default function HsePlanPage() {
  return (
    <div>
      <HsePlanTemplate />
    </div>
  )
}
