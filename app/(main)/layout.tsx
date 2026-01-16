import type { Metadata } from 'next'
import { cookies } from 'next/headers'

import { RootLayoutContent } from '@/components/organisms'
import { SidebarStoreProvider } from '@/stores'

export const metadata: Metadata = {
  title: 'New CSMS App',
  description: 'Re-engineered CSMS application',
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies()
  const expandedMenusCookie = cookieStore.get('sidebar:expanded')?.value
  let defaultExpandedMenus: Record<string, boolean> = {}

  if (expandedMenusCookie) {
    try {
      defaultExpandedMenus = JSON.parse(decodeURIComponent(expandedMenusCookie))
    } catch (e) {
      defaultExpandedMenus = {}
    }
  }

  return (
    <div className="h-screen w-screen overflow-hidden">
      <SidebarStoreProvider>
        <RootLayoutContent>{children}</RootLayoutContent>
      </SidebarStoreProvider>
    </div>
  )
}
