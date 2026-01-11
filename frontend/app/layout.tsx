import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'UrbanWatts - Adaptive Energy Forecasting',
  description: 'Real-time energy consumption forecasting and anomaly detection for smart cities',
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

