export default function Footer() {
  return (
    <footer className="bg-black/90 border-t border-amber-500/20 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-amber-400 mb-4">Layanan</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="/wedding" className="hover:text-amber-300">Wedding Organizer</a></li>
              <li><a href="/event" className="hover:text-amber-300">Event Organizer</a></li>
              <li><a href="/equipment" className="hover:text-amber-300">Sewa Alat Event</a></li>
              <li><a href="/glamping" className="hover:text-amber-300">Glamping & Resort</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-amber-400 mb-4">Bisnis</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="/gym" className="hover:text-amber-300">Visera Gym</a></li>
              <li><a href="/portfolio" className="hover:text-amber-300">Portfolio</a></li>
              <li><a href="/vendor-directory" className="hover:text-amber-300">Vendor Directory</a></li>
              <li><a href="/blog" className="hover:text-amber-300">Blog & Tips</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-amber-400 mb-4">Kontak</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>📱 0812-4007-3217</li>
              <li>📱 0852-4466-1150 (Vicca)</li>
              <li>📱 0812-4802-9156 (Visera)</li>
              <li>📍 Jayapura, Papua</li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-amber-400 mb-4">Follow</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="#" className="hover:text-amber-300">Instagram</a></li>
              <li><a href="#" className="hover:text-amber-300">TikTok</a></li>
              <li><a href="#" className="hover:text-amber-300">Facebook</a></li>
              <li><a href="#" className="hover:text-amber-300">YouTube</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-amber-500/20 pt-8 text-center text-sm text-gray-400">
          <p>© 2026 Papua Kreatif Group. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}