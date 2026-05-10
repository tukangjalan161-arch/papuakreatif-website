import type { Metadata } from 'next'
export const metadata: Metadata = { title: 'INPRO.ID — Sewa Alat Event Papua', description: 'Sewa alat event: sound system, lighting, stage, tent, furniture.' }
export default function EquipmentPage() {
  return (
    <main className="min-h-screen pt-24 pb-16">
      <section className="px-4 py-20 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-purple-500/20 text-purple-400 px-4 py-2 rounded-full text-sm mb-6">🎛️ INPRO.ID Equipment Rental</div>
          <h1 className="text-4xl md:text-6xl font-black mb-6">Sewa Alat <span className="bg-gradient-to-r from-purple-400 to-violet-500 bg-clip-text text-transparent">Event</span> Profesional</h1>
          <p className="text-gray-400 text-lg mb-8">Sound system, lighting, stage, tent, furniture — semua ready. Include setup & teknis.</p>
          <a href="https://wa.me/6281240073217" className="bg-gradient-to-r from-purple-500 to-violet-500 text-white font-bold px-8 py-4 rounded-full hover:scale-105 transition">Request Quotation 📩</a>
        </div>
      </section>
      <section className="px-4 py-20 bg-black/50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Kategori Equipment</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[{icon:'🔊',title:'Sound System',items:'Active speaker, subwoofer, mixer, wireless mic, monitor'},{icon:'💡',title:'Lighting',items:'Moving head, par LED, spotlights, laser, fog machine'},{icon:'🎬',title:'Stage',items:'Stage platform, runway, backdrop, catwalk'},{icon:'⛺',title:'Tent & Canopy',items:'Ring tent, canopy, gazebo, marquee'},{icon:'🪑',title:'Furniture',items:'Standing bar, meja bar, sofa, beanbag, photobooth'},{icon:'📽️',title:'Multimedia',items:'LED screen, projector, laptop, camera, streaming rig'}].map((cat) => (
              <div key={cat.title} className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <div className="text-4xl mb-4">{cat.icon}</div>
                <h3 className="text-xl font-bold text-white mb-2">{cat.title}</h3>
                <p className="text-gray-400 text-sm">{cat.items}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="px-4 py-20 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">Butuh equipment untuk event?</h2>
          <p className="text-gray-400 mb-8">Kirim detil event — kami kasih quotation dalam 1x24 jam.</p>
          <a href="https://wa.me/6281240073217" className="bg-gradient-to-r from-purple-500 to-violet-500 text-white font-bold px-8 py-4 rounded-full hover:scale-105 transition">Request Quote →</a>
        </div>
      </section>
    </main>
  )
}
