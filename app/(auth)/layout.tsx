import { Metadata } from 'next'

import { AuthClientLayout } from '@/components/organisms/layouts/auth'

export const metadata: Metadata = {
  title: 'Auth - New CSMS App',
  description: 'Authentication pages for New CSMS App',
}

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="h-screen w-screen overflow-hidden">
      <AuthClientLayout>{children}</AuthClientLayout>
    </div>
  )
}
