import type { Metadata } from 'next'
export const metadata: Metadata = { title: 'Injros View — Glamping & Resort Papua', description: 'Glamping experience eksotis di alam terbuka Papua.' }
export default function GlampingPage() {
  return (
    <main className="min-h-screen pt-24 pb-16">
      <section className="px-4 py-20 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-amber-500/20 text-amber-400 px-4 py-2 rounded-full text-sm mb-6">🏕️ Injros View Glamping</div>
          <h1 className="text-4xl md:text-6xl font-black mb-6">Glamping <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">Experience</span> di Alam Papua</h1>
          <p className="text-gray-400 text-lg mb-8">Escape dari hiruk-pikuk kota. Nikmati alam murni dengan fasilitas glamping premium.</p>
          <a href="https://wa.me/6281240073217" className="bg-gradient-to-r from-amber-500 to-orange-500 text-black font-bold px-8 py-4 rounded-full hover:scale-105 transition">Booking Sekarang 🌿</a>
        </div>
      </section>
      <section className="px-4 py-20 bg-black/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Paket Accommodation</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[{icon:'👫',title:'Pasangan (2 Pax)',price:'Rp 300.000/malam',note:'Wajib married couples'},{icon:'👨‍👩‍👧‍👦',title:'Keluarga (max 4 Pax)',price:'Rp 350.000/malam',note:'Inclusive breakfast'},{icon:'👥',title:'Grup (min 4 Pax)',price:'Rp 900.000/paket',note:'Full day package'},{icon:'🌅',title:'Day Trip',price:'Rp 150.000/org',note:'Include lunch & activities'}].map((pkg) => (
              <div key={pkg.title} className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-4xl">{pkg.icon}</span>
                  <div><h3 className="text-xl font-bold text-white">{pkg.title}</h3><p className="text-2xl font-black text-amber-400">{pkg.price}</p></div>
                </div>
                <p className="text-gray-400 text-sm">{pkg.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="px-4 py-20 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">Mau booking glamping?</h2>
          <p className="text-gray-400 mb-8">Hubungi kami untuk cek availability.</p>
          <a href="https://wa.me/6281240073217" className="bg-gradient-to-r from-amber-500 to-orange-500 text-black font-bold px-8 py-4 rounded-full hover:scale-105 transition">WhatsApp Booking →</a>
        </div>
      </section>
    </main>
  )
}
