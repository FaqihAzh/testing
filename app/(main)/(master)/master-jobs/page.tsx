import { Metadata } from 'next'

import { MasterJobsTemplates } from '@/components/templates'

export const metadata: Metadata = {
  title: 'Master Pekerjaan - CSMS',
  description: 'Halaman untuk manajemen daftar Pekerjaan.',
}

export default function MasterJobsPage() {
  return <MasterJobsTemplates />
}
