import type { Metadata } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({
  variable: '--font-heading',
  subsets: ['latin'],
  display: 'swap',
})

const inter = Inter({
  variable: '--font-body',
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'The Buttery — Fifty Years of Coming Home',
  description: 'From a butter factory to Australia\'s pioneering therapeutic community. The full story of The Buttery — 50 years of recovery, transformation, and the next chapter.',
  openGraph: {
    title: 'The Buttery — Fifty Years of Coming Home',
    description: 'From a butter factory to Australia\'s pioneering therapeutic community.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  )
}
