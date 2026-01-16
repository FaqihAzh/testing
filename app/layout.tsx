import 'react-day-picker/style.css'

import type { Metadata } from 'next'

import './globals.css'
import { QueryProvider } from './providers'

export const metadata: Metadata = {
  title: 'New CSMS App',
  description: 'Re-engineered CSMS application',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  )
}
