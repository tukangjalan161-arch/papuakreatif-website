import type { Metadata } from 'next'
export const metadata: Metadata = { title: 'Vendor Directory — Papua Kreatif', description: 'Directory vendor婚礼 & event terpercaya dari seluruh Indonesia.' }
export default function VendorDirectoryPage() {
  const categories = ['Semua', 'Dekorasi', 'Catering', 'Foto & Video', 'Makeup', 'Entertainment', 'Venue', 'Souvenir', 'Undangan', 'Dress']
  return (
    <main className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-amber-500/20 text-amber-400 px-4 py-2 rounded-full text-sm mb-6">📋 Vendor Directory</div>
          <h1 className="text-4xl md:text-6xl font-black mb-4"><span className="bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-500 bg-clip-text text-transparent">Directory Vendor</span> Terpercaya</h1>
          <p className="text-gray-400 max-w-2xl mx-auto">Temukan vendor婚礼 & event terbaik dari seluruh Indonesia. Ter-verifikasi, berpengalaman, dan terpercaya.</p>
        </div>
        <div className="max-w-2xl mx-auto mb-12">
          <div className="flex gap-4">
            <input type="text" placeholder="Cari vendor (mis: dekorasi, catering, foto)" className="flex-1 bg-white/10 border border-white/20 rounded-full px-6 py-4 text-white placeholder-gray-400 focus:border-amber-500 focus:outline-none" />
            <button className="bg-gradient-to-r from-amber-500 to-yellow-500 text-black font-bold px-6 py-4 rounded-full hover:scale-105 transition">Cari</button>
          </div>
        </div>
        <div className="flex flex-wrap gap-3 justify-center mb-16">
          {categories.map((cat) => (<button key={cat} className={`px-5 py-2 rounded-full text-sm font-medium transition ${cat === 'Semua' ? 'bg-amber-500 text-black' : 'bg-white/10 text-gray-300 hover:bg-amber-500/20'}`}>{cat}</button>))}
        </div>
        <div className="text-center py-20 bg-white/5 rounded-3xl border border-dashed border-amber-500/30">
          <div className="text-6xl mb-6">🚧</div>
          <h3 className="text-2xl font-bold text-white mb-4">Vendor Directory Dalam Pembangunan</h3>
          <p className="text-gray-400 max-w-md mx-auto mb-8">Kami sedang menyusun database vendor terbaik dari seluruh Indonesia. Stay tuned!</p>
          <a href="https://wa.me/6281240073217" className="bg-gradient-to-r from-amber-500 to-yellow-500 text-black font-bold px-8 py-4 rounded-full hover:scale-105 transition inline-flex items-center gap-2">Jadi Vendor Partner? Hubungi Kami 📩</a>
        </div>
      </div>
    </main>
  )
}
