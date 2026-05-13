import type { Metadata } from 'next'
export const metadata: Metadata = {
  title: 'Wedding Organizer — Vicca Sera by Papua Kreatif',
  description: 'Wedding organizer profesional di Papua. Paket lengkap Rp 110 - 175 juta, all-in termasuk PPN 12%. Catering, dekorasi, sound, foto/video — semua included.',
}
const packages = [
  { name: 'SKYLINE', price: 'Rp 110 Jt', pax: '200 tamu', desc: 'Paket essentials untuk 200 tamu', items: ['Dekorasi standar', 'Sound system', 'Lighting dasar', 'MC', 'Dokumentasi foto', 'Catering 600 pax', 'MUA 1-2 org', 'Incl. PPN 12%'], popular: false },
  { name: 'CYCLOOP', price: 'Rp 125 Jt', desc: 'Enhanced dengan hiburan', items: ['Semua SKYLINE', 'Entertainment', 'Styling premium', 'Pre-wedding photo', 'Undangan digital'], popular: true },
  { name: 'NUMBAY', price: 'Rp 145 Jt', desc: 'Premium dengan full entertainment', items: ['Semua CYCLOOP', 'Live music', 'Extra decoration', 'Photo booth', 'Wedding gift'], popular: false },
  { name: 'YOUTEFA', price: 'Rp 175 Jt', desc: 'Exclusive untuk wedding impian', items: ['Semua NUMBAY', 'Exclusive styling', 'Premium entertainment', 'Full video doc', 'VIP treatment'], popular: false },
]
export default function WeddingPage() {
  return (
    <main className="min-h-screen pt-24 pb-16">
      <section className="px-4 py-20 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-pink-500/20 text-pink-400 px-4 py-2 rounded-full text-sm mb-6">💍 Vicca Sera Wedding</div>
          <h1 className="text-4xl md:text-6xl font-black mb-6">Wedding <span className="bg-gradient-to-r from-pink-400 to-red-500 bg-clip-text text-transparent">Organizer</span> Profesional</h1>
          <p className="text-gray-400 text-lg mb-8">Bikin wedding impian jadi kenyataan. Dari planning hingga hari H — kami handle semuanya.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://wa.me/6285244661150" className="bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold px-8 py-4 rounded-full hover:scale-105 transition">Konsultasi Wedding 📩</a>
            <a href="#packages" className="border border-pink-500 text-pink-400 px-8 py-4 rounded-full hover:bg-pink-500/10 transition">Lihat Paket</a>
          </div>
        </div>
      </section>
      <section id="packages" className="px-4 py-20 bg-black/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Pilih <span className="bg-gradient-to-r from-pink-400 to-red-500 bg-clip-text text-transparent">Paket Wedding</span></h2>
            <p className="text-gray-400">Semua paket sudah termasuk PPN 12%</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {packages.map((pkg) => (
              <div key={pkg.name} className={`relative bg-white/5 border rounded-2xl p-6 hover:scale-105 transition ${pkg.popular ? 'border-pink-500 ring-2 ring-pink-500/50' : 'border-white/10'}`}>
                {pkg.popular && <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-pink-500 text-white text-xs font-bold px-4 py-1 rounded-full">TERPOPULER</div>}
                <h3 className="text-2xl font-black text-pink-400 mb-1">{pkg.name}</h3>
                <div className="text-3xl font-black text-white mb-2">{pkg.price}</div>
                <p className="text-gray-400 text-sm mb-6">{pkg.desc}</p>
                <ul className="space-y-2 mb-8">{pkg.items.map((item) => (<li key={item} className="flex items-start gap-2 text-sm text-gray-300"><span className="text-green-400">✓</span> {item}</li>))}</ul>
                <a href="https://wa.me/6285244661150" className={`block text-center py-3 rounded-full font-semibold transition ${pkg.popular ? 'bg-pink-500 text-white hover:bg-pink-600' : 'border border-pink-500 text-pink-400 hover:bg-pink-500/10'}`}>Pilih Paket Ini</a>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8">Proses Kerja Kami</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[{step:'01',title:'Konsultasi',desc:'Bahas konsep & budget'},{step:'02',title:'Quotation',desc:'Dapat detail penawaran'},{step:'03',title:'Kontrak',desc:'Bayar DP 30%'},{step:'04',title:'Eksekusi',desc:'Planning ke hari H'}].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-pink-500 to-red-500 flex items-center justify-center text-2xl font-black mx-auto mb-4">{item.step}</div>
                <h3 className="font-bold text-white mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="px-4 py-20 text-center bg-gradient-to-b from-transparent to-pink-500/10">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">Siapkan Wedding Impian Anda</h2>
          <p className="text-gray-400 mb-8">Chat WhatsApp untuk konsultasi gratis dan penawaran personnalisé.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://wa.me/6285244661150" className="bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold px-8 py-4 rounded-full hover:scale-105 transition inline-flex items-center gap-2 justify-center">💍 Vicca Sera (Wedding)</a>
            <a href="https://wa.me/6281240073217" className="border border-white/20 text-white px-8 py-4 rounded-full hover:bg-white/10 transition">General Inquiry</a>
          </div>
        </div>
      </section>
    </main>
  )
}
