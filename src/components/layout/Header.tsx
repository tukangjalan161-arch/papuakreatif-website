export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-lg border-b border-amber-500/20">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-yellow-600 flex items-center justify-center font-bold text-black text-lg">
            PK
          </div>
          <span className="text-xl font-bold text-white">Papua Kreatif</span>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <a href="/wedding" className="text-amber-400 hover:text-amber-300 transition">Wedding</a>
          <a href="/event" className="text-amber-400 hover:text-amber-300 transition">Event EO</a>
          <a href="/gym" className="text-amber-400 hover:text-amber-300 transition">Visera Gym</a>
          <a href="/glamping" className="text-amber-400 hover:text-amber-300 transition">Glamping</a>
          <a href="/equipment" className="text-amber-400 hover:text-amber-300 transition">Equipment</a>
          <a href="/portfolio" className="text-amber-400 hover:text-amber-300 transition">Portfolio</a>
          <a href="/vendor-directory" className="text-amber-400 hover:text-amber-300 transition">Vendor</a>
        </nav>
        <a href="https://wa.me/6281240073217" className="btn-primary text-sm">
          Hubungi Kami
        </a>
      </div>
    </header>
  )
}