import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Mentis - School Assistant',
  description: 'Human-Like AI School Assistant — Chat, Voice & Avatar',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}
