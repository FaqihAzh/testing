import { Metadata } from 'next'

import { MasterFaqTemplate } from '@/components/templates'

export const metadata: Metadata = {
  title: 'Master FAQ - CSMS',
  description: 'Halaman untuk manajemen daftar FAQ.',
}

export default function MasterFaqPage() {
  return (
    <div>
      <MasterFaqTemplate />
    </div>
  )
}
