import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { LiveChat } from '@/components/live-chat'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter'
})

const spaceGrotesk = Space_Grotesk({ 
  subsets: ['latin'],
  variable: '--font-space-grotesk'
})

export const metadata: Metadata = {
  title: 'NexusConnect | Enterprise Call Center & IT Solutions',
  description: 'Industry-leading call center services and IT solutions. 24/7 support, 99.9% uptime, and enterprise-grade technology for businesses of all sizes.',
  keywords: ['call center', 'IT solutions', 'customer support', 'help desk', 'enterprise technology', 'managed services'],
  generator: 'v0.app',
}

export const viewport: Viewport = {
  themeColor: '#3b5eff',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} bg-background`}>
      <body className="font-sans antialiased min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
        <LiveChat />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
