import type { Metadata } from 'next'
export const metadata: Metadata = { title: 'Portfolio — Papua Kreatif Event & Wedding', description: 'Portfolio event dan wedding yang sudah ditangani.' }
export default function PortfolioPage() {
  const items = [
    {cat:'Wedding',loc:'Jayapura',year:'2025',desc:'Wedding adat Papua fusion moderna. 400 tamu.'},
    {cat:'Corporate',loc:'Jakarta',year:'2025',desc:'Product launch Samsung. 1000 peserta.'},
    {cat:'Concert',loc:'Papua',year:'2024',desc:'Music festival. 5000+ penonton.'},
    {cat:'Wedding',loc:'Bali',year:'2025',desc:'Destination wedding tropical theme. 150 tamu.'},
    {cat:'Exhibition',loc:'Surabaya',year:'2024',desc:'Trade show dengan 200 booth. 10.000 pengunjung.'},
    {cat:'Wedding',loc:'Jayapura',year:'2024',desc:'Wedding garden theme. 300 tamu. Fully decorated.'},
  ]
  return (
    <main className="min-h-screen pt-24 pb-16">
      <section className="px-4 py-20 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-amber-500/20 text-amber-400 px-4 py-2 rounded-full text-sm mb-6">🎨 Portfolio</div>
          <h1 className="text-4xl md:text-6xl font-black mb-6">Hasil Kerja <span className="bg-gradient-to-r from-amber-300 to-yellow-500 bg-clip-text text-transparent">Kami</span></h1>
          <p className="text-gray-400 text-lg">500+ event dan wedding berhasil ditangani.</p>
        </div>
      </section>
      <section className="px-4 py-16 bg-black/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {items.map((item, i) => (
              <div key={i} className="group relative aspect-video bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl overflow-hidden cursor-pointer">
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs bg-amber-500/20 text-amber-400 px-2 py-1 rounded">{item.cat}</span>
                    <span className="text-xs text-gray-400">{item.loc} • {item.year}</span>
                  </div>
                  <p className="text-white font-medium">{item.desc}</p>
                </div>
                <div className="absolute inset-0 bg-amber-500/5 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                  <span className="text-amber-400 font-semibold">Lihat Detail →</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="px-4 py-20 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">Mau bikin event seperti ini?</h2>
          <p className="text-gray-400 mb-8">Konsultasi gratis. Tim kami siap bantu realisasikan.</p>
          <a href="https://wa.me/6281240073217" className="bg-gradient-to-r from-amber-500 to-yellow-500 text-black font-bold px-8 py-4 rounded-full hover:scale-105 transition">Discuss Your Event →</a>
        </div>
      </section>
    </main>
  )
}
