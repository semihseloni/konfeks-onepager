
import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Konfeks Tekstil',
  description: 'Global textile manufacturing partner – Turkey & Uzbekistan hubs.',
  alternates: {
    languages: {
      'en': 'https://www.konfeks.net/en',
      'tr': 'https://www.konfeks.net/tr',
      'es': 'https://www.konfeks.net/es',
      'x-default': 'https://www.konfeks.net/',
    }
  }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
