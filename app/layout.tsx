import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import SmoothScroll from '@/components/SmoothScroll'
import './globals.css'

const geist = localFont({
  src: './fonts/Geist-DMT.woff2',
  weight: '100 900',
  variable: '--font-geist',
  display: 'swap',
})

const geistMono = localFont({
  src: './fonts/GeistMonoVF.woff',
  weight: '100 900',
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'builderOS',
  description: 'Your personal operating system on one screen.',
  applicationName: 'builderOS',
  appleWebApp: {
    capable: true,
    title: 'builderOS',
    statusBarStyle: 'black-translucent',
  },
  other: { 'mobile-web-app-capable': 'yes' },
  formatDetection: { telephone: false },
}

export const viewport: Viewport = {
  themeColor: '#050608',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable}`}>
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  )
}
