import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

export default function Home() {
  const services = [
    {
      title: 'Wedding Organizer',
      desc: 'Vicca Sera — paket lengkap Rp 110 - 175 juta all-in incl. PPN. Catering, dekorasi, sound, foto/video included. Ratusan wedding berhasil.',
      href: '/wedding',
      icon: '💍',
      color: 'from-pink-500 to-rose-500',
    },
    {
      title: 'Event Organizer',
      desc: 'EO profesional untuk corporate, seminar, concert, exhibition.',
      href: '/event',
      icon: '🎪',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'Sewa Alat Event',
      desc: 'INPRO.ID — sound system, lighting, stage, tent, furniture.',
      href: '/equipment',
      icon: '🎛️',
      color: 'from-purple-500 to-violet-500',
    },
    {
      title: 'Visera Gym',
      desc: 'Gym premium di Jayapura. Membership, personal training, kelas.',
      href: '/gym',
      icon: '🏋️',
      color: 'from-green-500 to-emerald-500',
    },
    {
      title: 'Glamping & Resort',
      desc: 'Injros View — pengalaman glamping eksotis di tengah alam Papua.',
      href: '/glamping',
      icon: '🏕️',
      color: 'from-amber-500 to-orange-500',
    },
    {
      title: 'Vendor Directory',
      desc: 'Cari vendor婚礼 & event terpercaya dari seluruh Indonesia.',
      href: '/vendor-directory',
      icon: '📋',
      color: 'from-amber-400 to-yellow-500',
    },
  ]

  return (
    <main className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 pb-16 px-4">
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-transparent" />
        <div className="relative z-10 text-center max-w-4xl">
          <div className="mb-6 inline-flex items-center gap-2 bg-amber-500/20 text-amber-400 px-4 py-2 rounded-full text-sm">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Papua Indonesia Event & Wedding #1
          </div>
          <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
            <span className="bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-500 bg-clip-text text-transparent">
              Papua Kreatif
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-4">
            Solusi Lengkap Event & Wedding di Indonesia
          </p>
          <p className="text-gray-400 mb-10 max-w-2xl mx-auto">
            Dari planning hingga execution — kami handle semuanya. Wedding, corporate event, 
            exhibition, concert, hingga glamping experience.trusted oleh 500+ client.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/wedding" className="btn-primary text-lg">
              Lihat Paket Wedding 💍
            </a>
            <a href="https://wa.me/6281240073217" className="border border-amber-500 text-amber-400 px-8 py-3 rounded-full hover:bg-amber-500/10 transition">
              Konsultasi Gratis →
            </a>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Semua Layanan dalam <span className="section-gold">Satu Platform</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Tidak perlu cari-cari. Semua kebutuhan event dan wedding Anda ada di sini.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((svc) => (
              <a
                key={svc.title}
                href={svc.href}
                className="group relative bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-amber-500/50 hover:bg-white/10 transition-all hover:scale-105"
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${svc.color} flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition`}>
                  {svc.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{svc.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{svc.desc}</p>
                <div className="mt-4 text-amber-400 text-sm font-semibold group-hover:underline">
                  Selengkapnya →
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-20 px-4 bg-black/50">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">
            Dipercaya oleh <span className="section-gold">500+ Client</span> di Seluruh Indonesia
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { num: '500+', label: 'Event Ditangani' },
              { num: '4.8★', label: 'Rating Google' },
              { num: '15+', label: 'Tahun Pengalaman' },
              { num: '17', label: 'Kategori Vendor' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-4xl md:text-5xl font-black text-amber-400 mb-2">{stat.num}</div>
                <div className="text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Siap bikin event / wedding impian?
          </h2>
          <p className="text-gray-400 mb-8">
            Konsultasi gratis. Kami bantu rencanakan dari awal sampai akhir.
          </p>
          <a href="https://wa.me/6281240073217" className="btn-primary text-lg inline-flex items-center gap-2">
            <span>Chat WhatsApp Sekarang</span>
            <span>📱</span>
          </a>
        </div>
      </section>

      <Footer />
    </main>
  )
}