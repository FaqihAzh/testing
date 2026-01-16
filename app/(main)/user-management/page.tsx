import { Metadata } from 'next'

import { UserTemplate } from '@/components/templates'

export const metadata: Metadata = {
  title: 'User Management - CSMS',
  description: 'Halaman manajemen user dalam aplikasi CSMS.',
}

export default function UserManagementPage() {
  return <UserTemplate />
}
