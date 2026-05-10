import type { Metadata } from 'next'
export const metadata: Metadata = { title: 'Visera Gym — Premium Fitness di Jayapura', description: 'Visera Gym. Membership, personal training, kelas fitness.' }
export default function GymPage() {
  return (
    <main className="min-h-screen pt-24 pb-16">
      <section className="px-4 py-20 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-green-500/20 text-green-400 px-4 py-2 rounded-full text-sm mb-6">🏋️ Visera Gym</div>
          <h1 className="text-4xl md:text-6xl font-black mb-6">Fitness <span className="bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">Premium</span> di Jayapura</h1>
          <p className="text-gray-400 text-lg mb-8">Equipments modern, personal trainer bersertifikat, suasana motivating.</p>
          <a href="https://wa.me/6281248029156" className="bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold px-8 py-4 rounded-full hover:scale-105 transition">Gabung Sekarang 💪</a>
        </div>
      </section>
      <section className="px-4 py-20 bg-black/50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Paket Membership</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[{type:'Regular',p1:'Rp 450.000',p3:'Rp 1.200.000',p6:'Rp 2.250.000',p12:'Rp 4.000.000'},{type:'Student',p1:'Rp 350.000',p3:'Rp 950.000',p6:'Rp 1.800.000',p12:'Rp 3.200.000'},{type:'Couple',p1:'Rp 750.000',p3:'Rp 2.100.000',p6:'Rp 4.000.000',p12:'Rp 7.200.000'},{type:'Corporate',p1:'Rp 400.000/org',p3:'Rp 1.100.000/org',p6:'Rp 2.000.000/org',p12:'Rp 3.600.000/org'}].map((pkg) => (
              <div key={pkg.type} className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <h3 className="text-xl font-bold text-green-400 mb-4">{pkg.type}</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-gray-400">1 Bulan</span><span className="text-white font-semibold">{pkg.p1}</span></div>
                  <div className="flex justify-between"><span className="text-gray-400">3 Bulan</span><span className="text-white font-semibold">{pkg.p3}</span></div>
                  <div className="flex justify-between"><span className="text-gray-400">6 Bulan</span><span className="text-white font-semibold">{pkg.p6}</span></div>
                  <div className="flex justify-between"><span className="text-gray-400">12 Bulan</span><span className="text-white font-semibold">{pkg.p12}</span></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="px-4 py-20 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">Personal Training</h2>
          <p className="text-gray-400 mb-6">1-on-1 dengan trainer bersertifikat.</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[{price:'Rp 250rb',label:'per sesi'},{price:'Rp 1jt',label:'5 sesi'},{price:'Rp 2.25jt',label:'10 sesi'},{price:'Rp 3.5jt',label:'14 sesi'}].map((p) => (
              <div key={p.price} className="bg-white/5 rounded-xl p-4"><div className="text-2xl font-black text-green-400">{p.price}</div><div className="text-sm text-gray-400">{p.label}</div></div>
            ))}
          </div>
          <a href="https://wa.me/6281248029156" className="bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold px-8 py-4 rounded-full hover:scale-105 transition">Booking PT Sekarang →</a>
        </div>
      </section>
    </main>
  )
}
