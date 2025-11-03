import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AI Remix Studio - Automatic Song Remixer',
  description: 'Upload your songs and let AI create amazing remixes automatically',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
