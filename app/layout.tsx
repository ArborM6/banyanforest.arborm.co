import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/next'
import { headers } from 'next/headers'
import { siteOrigin } from '@/lib/site'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const lang = (await headers()).get('x-site-language') || 'zh-Hant'
  return (
    <html lang={lang} className="bg-[#0C0C0E]">
      <body className="font-sans antialiased bg-[#0C0C0E] text-[#F5F2EC]">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
