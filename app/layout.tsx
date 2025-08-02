import type { Metadata } from 'next'
import './globals.css'
import ModernNavigation from '@/components/Navigation'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Naman Kumar - Backend & Blockchain Developer',
  description: 'Portfolio of Naman Kumar - Experienced Backend and Blockchain Developer specializing in Go, Rust, and decentralized applications.',
  keywords: 'Naman Kumar, Backend Developer, Blockchain Developer, Go, Rust, DeFi, Smart Contracts',
  openGraph: {
    title: 'Naman Kumar - Backend & Blockchain Developer',
    description: 'Portfolio showcasing innovative backend and blockchain solutions',
    type: 'website',
  },
  metadataBase: new URL('https://your-domain.com'), // or process.env.NEXT_PUBLIC_SITE_URL
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
        <ModernNavigation />
        {children}
        <Footer />
      </body>
    </html>
  )
}
