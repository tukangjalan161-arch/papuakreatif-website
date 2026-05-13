export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-lg border-b border-blue-500/20">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <a href="/" className="flex items-center gap-3">
          <img src="/logo.png" alt="Papua Kreatif" className="h-12 w-auto object-contain" />
        </a>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <a href="/wedding" className="text-blue-400 hover:text-blue-300 transition">Wedding</a>
          <a href="/event" className="text-blue-400 hover:text-blue-300 transition">Event EO</a>
          <a href="/gym" className="text-blue-400 hover:text-blue-300 transition">Visera Gym</a>
          <a href="/glamping" className="text-blue-400 hover:text-blue-300 transition">Glamping</a>
          <a href="/equipment" className="text-blue-400 hover:text-blue-300 transition">Equipment</a>
          <a href="/portfolio" className="text-blue-400 hover:text-blue-300 transition">Portfolio</a>
          <a href="/vendor-directory" className="text-blue-400 hover:text-blue-300 transition">Vendor</a>
        </nav>
        <a href="https://wa.me/6281240073217" className="btn-primary text-sm">
          Hubungi Kami
        </a>
      </div>
    </header>
  )
}