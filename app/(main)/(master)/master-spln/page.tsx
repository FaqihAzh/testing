import { Metadata } from 'next'

import { MasterSplnTemplates } from '@/components/templates'

export const metadata: Metadata = {
  title: 'Master SPLN - CSMS',
  description: 'Halaman manajemen data standar SPLN.',
}
export default function MasterSplnPage() {
  return <MasterSplnTemplates />
}
