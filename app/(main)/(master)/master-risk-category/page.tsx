import { Metadata } from 'next'

import { MasterRiskCategoryTemplates } from '@/components/templates'

export const metadata: Metadata = {
  title: 'Master Risk Category - CSMS',
  description: 'Halaman manajemen kategori dan tingkatan risiko.',
}

export default function MasterRiskCategoryPage() {
  return <MasterRiskCategoryTemplates />
}
