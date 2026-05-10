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
      <head>
        <script type="application/ld+json">{`
          {
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "Papua Kreatif Group",
            "description": "Event & Wedding Organizer profesional di Papua dan Indonesia",
            "url": "https://papuakreatif.id",
            "areaServed": "Indonesia",
            "serviceType": ["Wedding Planning", "Event Organization", "Equipment Rental"]
          }
        `}</script>
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}