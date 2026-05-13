import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Papua Kreatif — Event & Wedding Organizer Indonesia',
  description: 'Solusi lengkap event & wedding organizer di Papua dan seluruh Indonesia. EO profesional, wedding planner, sewa alat event, dan vendor directory terpercaya.',
  keywords: 'wedding organizer papua, EO event papua, event organizer jayapura, wedding planner indonesia, sewa alat event, vendor wedding',
  authors: [{ name: 'Papua Kreatif Group' }],
  openGraph: {
    title: 'Papua Kreatif — Event & Wedding Organizer Indonesia',
    description: 'Solusi lengkap event & wedding organizer. Professional, terpercaya, dan berpengalaman.',
    url: 'https://papuakreatif.id',
    siteName: 'Papua Kreatif',
    locale: 'id_ID',
    type: 'website',
    images: [{ url: '/logo.png', width: 800, height: 300, alt: 'Papua Kreatif Logo' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Papua Kreatif — Event & Wedding Organizer',
    description: 'Solusi lengkap event & wedding organizer di Papua dan seluruh Indonesia.',
    images: ['/logo.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}