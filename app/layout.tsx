import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'Ahmad Rizki | Multimedia Designer & Video Editor',
  description: 'Professional portfolio of Ahmad Rizki - Multimedia Designer, Video Editor, and Graphic Designer. Showcasing creative works in design, video editing, and visual content creation.',
  keywords: ['multimedia designer', 'video editor', 'graphic designer', 'portfolio', 'creative', 'UI design'],
  authors: [{ name: 'Ahmad Rizki' }],
  openGraph: {
    title: 'Ahmad Rizki | Multimedia Designer & Video Editor',
    description: 'Professional portfolio showcasing creative works in design, video editing, and visual content creation.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#1a1f36',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id" className="bg-background">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
