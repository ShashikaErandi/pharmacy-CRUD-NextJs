import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'MediStock — Pharmacy Inventory',
  description: 'Practice CRUD app: Next.js + Laravel pharmacy inventory manager',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">{children}</body>
    </html>
  )
}
