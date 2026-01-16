'use client'

import { useState } from 'react'

import { BackToTop } from '@/components/molecules'
import { Footer, Header, MobileSidebar, Sidebar } from '@/components/organisms'

interface RootLayoutContentProps {
  children: React.ReactNode
}

export function RootLayoutContent({ children }: RootLayoutContentProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />

      <MobileSidebar isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />

      <div className="flex flex-col flex-1 min-w-0 bg-bg-quaternary overflow-hidden">
        <Header onMenuClick={() => setMobileMenuOpen(true)} />

        <main className="flex-1 overflow-y-auto overflow-x-hidden flex flex-col">
          {/* Wrapper min-h-full memastikan konten mengisi seluruh ruang.
             md:min-h-0 digunakan agar pada desktop flexbox tidak memaksa tinggi penuh 
             di dalam area scroll sehingga footer bisa diposisikan di luar alur scroll jika mau.
          */}
          <div className="flex flex-col flex-1 min-h-full">
            <div className="flex-1">{children}</div>

            {/* Footer Mobile: Hanya muncul di dalam scroll area pada mobile (md:hidden) */}
            <div className="md:hidden">
              <Footer />
            </div>
          </div>
        </main>

        {/* Footer Desktop: Tetap di bawah layar, tidak ikut ter-scroll (hidden md:block) */}
        <div className="hidden md:block">
          <Footer />
        </div>

        <BackToTop />
      </div>
    </div>
  )
}
