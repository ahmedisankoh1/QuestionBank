import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Question Bank - Mentorship Program',
  description: 'A volunteer-based mentorship program connecting students with mentors',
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

