import { Metadata } from 'next'

import { MasterPrivacyPolicyTemplate } from '@/components/templates/master'

export const metadata: Metadata = {
  title: 'Master Privacy Policy - CSMS',
  description: 'Halaman manajemen konten kebijakan privasi aplikasi.',
}

export default function MasterPrivacyPolicyPage() {
  return <MasterPrivacyPolicyTemplate />
}
