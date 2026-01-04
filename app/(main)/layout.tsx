import type { Metadata } from 'next'
import { cookies } from 'next/headers'

import { BackToTop } from '@/components/molecules'
import { Footer, Header, Sidebar } from '@/components/organisms'
import { SidebarStoreProvider } from '@/stores'

import '../globals.css'
import { QueryProvider } from '../providers'

export const metadata: Metadata = {
  title: 'New CSMS App',
  description: 'Re-engineered CSMS application',
}
export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies()
  const defaultCollapsed = cookieStore.get('sidebar:state')?.value === 'true'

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
    <html lang="en">
      <body className="overflow-hidden">
        <SidebarStoreProvider
          defaultCollapsed={defaultCollapsed}
          defaultExpandedMenus={defaultExpandedMenus}
        >
          <div className="flex h-screen">
            <Sidebar />
            <div className="flex flex-col flex-1 overflow-auto">
              <Header />
              <main className="flex-1 overflow-auto">
                <QueryProvider>
                  <div className="bg-secondary-background p-4">{children}</div>
                </QueryProvider>
              </main>
              <Footer />
              <BackToTop />
            </div>
          </div>
        </SidebarStoreProvider>
      </body>
    </html>
  )
}
