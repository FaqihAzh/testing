import { Metadata } from 'next'

import { MasterUnitTemplates } from '@/components/templates'

export const metadata: Metadata = {
  title: 'Master Unit - CSMS',
  description: 'Halaman manajemen daftar unit kerja.',
}

export default function MasterUnitPage() {
  return <MasterUnitTemplates />
}
