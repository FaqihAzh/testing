import { Metadata } from 'next'

import { MasterSoalTemplate } from '@/components/templates'

export const metadata: Metadata = {
  title: 'Master Soal - CSMS',
  description: 'Halaman untuk manajemen soal.',
}

export default function MasterSoalPage() {
  return <MasterSoalTemplate />
}
