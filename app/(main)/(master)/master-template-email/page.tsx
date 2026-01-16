import { Metadata } from 'next'

import { MasterEmailTemplate } from '@/components/templates'

export const metadata: Metadata = {
  title: 'Master Template Email - CSMS',
  description: 'Halaman manajemen template dan format notifikasi email.',
}

export default function MasterTemplateEmailPage() {
  return <MasterEmailTemplate />
}
