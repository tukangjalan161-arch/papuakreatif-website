import type { Metadata } from 'next'
export const metadata: Metadata = { title: 'Event Organizer — Papua Kreatif', description: 'Event organizer profesional untuk corporate, seminar, concert, exhibition.' }
export default function EventPage() {
  return (
    <main className="min-h-screen pt-24 pb-16">
      <section className="px-4 py-20 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-blue-500/20 text-blue-400 px-4 py-2 rounded-full text-sm mb-6">🎪 Event Organizer</div>
          <h1 className="text-4xl md:text-6xl font-black mb-6">Event <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Organizer</span> Profesional</h1>
          <p className="text-gray-400 text-lg mb-8">Corporate event, seminar, concert, exhibition — semua butuh perencanaan matang dan eksekusi sempurna.</p>
          <a href="https://wa.me/6281240073217" className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-bold px-8 py-4 rounded-full hover:scale-105 transition">Hubungi Kami 📩</a>
        </div>
      </section>
      <section className="px-4 py-20 bg-black/50">
        <div className="max-w-5xl mx-auto text-center mb-16"><h2 className="text-3xl font-bold">Layanan Event yang Kami Tangani</h2></div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto px-4">
          {[{icon:'🏢',title:'Corporate Event',desc:'Team building, gathering, product launch, award ceremony'},{icon:'🎤',title:'Seminar & Conference',desc:'Konferensi, workshop, expo, trade show'},{icon:'🎵',title:'Concert & Entertainment',desc:'Konser, festival, music event'},{icon:'🏛️',title:'Exhibition',desc:'Art exhibition, job fair, wedding expo'},{icon:'🎂',title:'Special Events',desc:'Anniversary, graduation, launching'},{icon:'🌐',title:'Hybrid Events',desc:'Online + offline dengan streaming setup'}].map((item) => (
            <div key={item.title} className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center hover:border-blue-500/50 transition">
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
              <p className="text-gray-400 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="px-4 py-20 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">Butuh EO untuk Event Anda?</h2>
          <p className="text-gray-400 mb-8">Konsultasi gratis. Tim kami siap bantu dari konsep sampai execution.</p>
          <a href="https://wa.me/6281240073217" className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-bold px-8 py-4 rounded-full hover:scale-105 transition">Chat WhatsApp →</a>
        </div>
      </section>
    </main>
  )
}
