import { Metadata } from 'next'

import { MasterKpiTemplate } from '@/components/templates'

export const metadata: Metadata = {
  title: 'Master KPI - CSMS',
  description: 'Halaman manajemen daftar soal-soal KPI.',
}

export default function MasterKpiPage() {
  return <MasterKpiTemplate />
}
