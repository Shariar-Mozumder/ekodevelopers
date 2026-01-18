import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'EKO Developers - Building Dreams, Creating Communities',
  description: 'EKO Developers is a leading real estate development company in Bangladesh, committed to building quality homes and commercial spaces.',
  keywords: 'real estate, property, Bangladesh, Dhaka, apartments, residential, commercial',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
          integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
          crossOrigin=""
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
