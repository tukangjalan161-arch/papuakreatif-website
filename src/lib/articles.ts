// Article Generator for Papua Kreatif — auto-published daily
// Sources: RSS feeds + AI-enhanced content about Papua services

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: "wedding" | "event" | "gym" | "glamping" | "equipment" | "tips" | "papua";
  tags: string[];
  publishedAt: string;
  author: string;
  featured: boolean;
  coverImage?: string;
}

// Content seed — articles about Papua Kreatif services
// In production, this would fetch from RSS/news and mix with AI generation
const articleTemplates: Article[] = [
  {
    slug: "tips-memilih-wedding-organizer-di-jayapura",
    title: "10 Tips Memilih Wedding Organizer di Jayapura Agar Hari Especial Tidak Slip",
    excerpt: "Persiapan pernikahan di Papua butuh kejelian tersendiri. Ini dia panduan lengkap dari Vicca Sera WO.",
    content: `
<h2>Persiapan Pernikahan di Papua: Dari Mana Mulai?</h2>
<p>Mungkin Kamu sedang di fase awal planning pernikahan, atau mungkin sudah scrolling Instagram mencari inspirasi selama berminggu-minggu. Apapun tahapnya, memilih <strong>Wedding Organizer (WO)</strong> yang tepat adalah langkah krusial yang akan menentukan bagaimana hari besarmu berjalan.</p>

<h3>1. Cek Portofolio dan Review</h3>
<p>Sebelum tanya harga, cek dulu track record mereka. Minta lihat hasil kerja di event sesungguhnya, bukan cuma foto estetik di feed Instagram. Untuk <strong>Vicca Sera Wedding Organizer</strong>, Kamu bisa lihat langsung portofolio di <strong>viccasera.com</strong> atau kontak langsung via WhatsApp 0852-4466-1150 (Bunda Vicca).</p>

<h3>2. Matangkan Budget dari Awal</h3>
<p>Pernikahan di tanah Papua punya keunikan sendiri — mulai dari adatistiadat yang perlu dihormati, distribusi guest list yang kadang jauh-jauh, sampai ketersediaan vendor lokal. Paket <strong>Rainbow Package</strong> Vicca Sera untuk 250-300 pax dibanderol Rp 70 juta sudah termasuk PPN 12%. Itu sudah mencakup dekorasi, entertainment, dan koordinator penuh.</p>

<h3>3. Perhatikan Komunikasi dan Responsivitas</h3>
<p>WO yang baik itu fast response. Kalau Kamu nanya Senin, jangan sampai jawabnya Kamis. Vicca Sera dikenal responsif lewat WhatsApp dan bisa follow up detail sampai ke hal terkecil.</p>

<h3>4. Pastikan Ada Koordinasi Hari-H</h3>
<p>Salah satu nilai plus Vicca Sera adalah adanya <strong>team leader di hari-H</strong> yang memastikan semua vendor berjalan sesuai schedule. Tanpa koordinasi yang matang, semua bisa berantakan.</p>

<h3>5. Pertimbangkan Paket All-In</h3>
<p>Pilih paket yang sudah include dekorasi, sound system, dokumentasi, dan MC. Dengan begitu Kamu nggak perlu coordinate banyak vendor sekaligus. Vicca Sera punya paket dari <strong>Rp 70 juta (Rainbow) sampai Rp 175 juta (Youtefa)</strong> untuk 500 pax.</p>
    `,
    category: "wedding",
    tags: ["wedding organizer", "jayapura", "vicca sera", "pernikahan papua", "tips"],
    publishedAt: new Date().toISOString(),
    author: "Vicca Sera WO",
    featured: true,
  },
  {
    slug: "apa-yang-dipilih-event-organizer-di-jayapura",
    title: "INPRO.ID — Event Organizer Profesional yang Jadi Andalan Bisnis di Papua",
    excerpt: "Dari seminar pemerintah sampai launching product company, INPRO.ID handle semuanya dengan SOP ketat.",
    content: `
<h2>Kenapa INPRO.ID Jadi Pilihan Utama EO di Jayapura?</h2>
<p>Bukan tanpa alasan INPRO.ID masuk daftar brand paling aktif di ekosistem <strong>Papua Kreatif Group</strong>. Dengan pengalaman handle event scale 50 sampai 2.000+ pax, mereka punya modul kerja yang bikin klien merasa aman sejak kickoff meeting sampai finishing report.</p>

<h3>Apa Saja yang Dioffer INPRO.ID?</h3>
<ul>
<li><strong>Corporate Event:</strong> seminar, workshop, team building, gathering</li>
<li><strong>Government Event:</strong> upacara, apel gabungan, kegiatan OPD</li>
<li><strong>Product Launch:</strong> launching vehicle, gadget, brand baru</li>
<li><strong>Exhibition & Bazaar:</strong> stan expo, booth trade show</li>
<li><strong>Incentive Trip:</strong> outing karyawan, tour gabungan</li>
</ul>

<h3>Harga Paket EO Full Service 2026</h3>
<table>
<tr><td>Basic</td><td>Rp 15.000.000</td></tr>
<tr><td>Silver (200 pax)</td><td>Rp 45.000.000</td></tr>
<tr><td>Gold (300 pax)</td><td>Rp 75.000.000</td></tr>
<tr><td>Platinum (500 pax)</td><td>Rp 130.000.000</td></tr>
</table>

<h3>Sistem Pemesanan</h3>
<p>Cukup hubungi <strong>0812-4007-3217</strong> (WA Bisnis) — tim INPRO.ID akan turun survey lokasi, buat planning, dan deliver quotation dalam 1x24 jam. DP 30% dan pelunasan H-7 sebelum event.</p>
    `,
    category: "event",
    tags: ["event organizer", "INPRO.ID", "jayapura", "EO Papua", "corporate event"],
    publishedAt: new Date().toISOString(),
    author: "INPRO.ID EO",
    featured: true,
  },
  {
    slug: "visera-gym-fitness-center-terbaik-di-jayapura",
    title: "Visera Gym — Fitness Center yang Punya Sistema buat Semua Level: dari Beginner sampai Pro Athlete",
    excerpt: "Bukan gym biasa. Visera hadir dengan Personal Training, kelas grup, dan fasilitas yang sesuai standar nasional.",
    content: `
<h2>Visera Gym: Lebih dari Sekadar Tempat Nge-Gym</h2>
<p>Bagi Kamu yang serius soal fitness, tahu persis bahwa gym yang baik itu bukan cuma soal jumlah equipment, tapi <strong>sistem programming</strong> yang bikin hasil nyata. Visera Gym di Jayapura punya itu semua — mulai dari floor plan yang efisien, equipment lengkap, sampai PT bersertifikat yang bisa bikin program sesuai goal Kamu.</p>

<h3>Membership Type 2026</h3>
<table>
<tr><th>Tipe</th><th>1 Bulan</th><th>3 Bulan</th><th>6 Bulan</th><th>12 Bulan</th></tr>
<tr><td>Regular</td><td>Rp 450.000</td><td>Rp 1.200.000</td><td>Rp 2.250.000</td><td>Rp 4.000.000</td></tr>
<tr><td>Student</td><td>Rp 350.000</td><td>Rp 950.000</td><td>Rp 1.800.000</td><td>Rp 3.200.000</td></tr>
<tr><td>Couple</td><td>Rp 750.000</td><td>Rp 2.100.000</td><td>Rp 4.000.000</td><td>Rp 7.200.000</td></tr>
<tr><td>Corporate</td><td>Rp 400.000/org</td><td>Rp 1.100.000/org</td><td>Rp 2.000.000/org</td><td>Rp 3.600.000/org</td></tr>
</table>

<h3>Personal Training</h3>
<p>One-on-one session dengan PT bersertifikat: Rp 250.000 per sesi. Beli 5 sesi Rp 1 juta, 10 sesi Rp 2.250.000, atau 14 sesi Rp 3.500.000 untuk hasil optimal.</p>

<h3>Lokasi</h3>
<p><strong>Jl. Guam, depan RM Safari</strong> (behind RM Safari). Parking luas, AC full, dan atmosphere yang motivating. Booking kelas atau tanya membership: <strong>0812-4802-9156</strong></p>
    `,
    category: "gym",
    tags: ["visera gym", "fitness jayapura", "personal training", "gym papua", "health"],
    publishedAt: new Date().toISOString(),
    author: "Visera Gym",
    featured: false,
  },
  {
    slug: "injros-view-glamping-papua-terbaik",
    title: "Injros View — Pengalaman Glamping di Atas Awan dengan View Danau Sentani",
    excerpt: "Mau weekend getaway yang beda? Injros View tawarkan experiential stay di ketinggian dengan fasilitas lengkap.",
    content: `
<h2>Injros View: Glamping Paling Instagram-worthy di Papua</h2>
<p>Kalau Kamu pikir glamping di Papua itu ribet dan jauh dari civilization — <strong>Injros View</strong> akan，改变错了. Lokasinya strategis, fasilitas lengkap, dan view Danau Sentani yang luar biasa bikin Kamu merasa di tempat yang sama sekali tidak di Papua.</p>

<h3>Paket Accommodation</h3>
<ul>
<li><strong>Pasangan (2 pax):</strong> Rp 300.000/malam — romantis, cozy, perfect untuk honeymoon</li>
<li><strong>Keluarga (max 4 pax):</strong> Rp 350.000/malam — space luas, cocok untuk keluarga</li>
<li><strong>Grup (min 4 pax):</strong> Rp 900.000/paket — camping vibes dengan fasilitas resort</li>
</ul>

<h3>Paket Open Trip</h3>
<ul>
<li><strong>Hollandia (hammock experience):</strong> Rp 125.000/org</li>
<li><strong>Heaven (tenda):</strong> Rp 175.000/org</li>
<li><strong>Youtefa (2H1M):</strong> Rp 350.000/org</li>
<li><strong>Tobati (self-service):</strong> Rp 500.000/org</li>
<li><strong>Star (makanan lengkap):</strong> Rp 600.000/org</li>
<li><strong>Day Trip:</strong> Rp 150.000/org</li>
<li><strong>Tur Numbay:</strong> Rp 125.000/org</li>
</ul>

<h3>Fasilitas</h3>
<p>Waterfall access, bonfire area, spot foto sunset, dan makanan khas Papua yang di-set oleh chef lokal. Booking via <strong>0812-4007-3217</strong></p>
    `,
    category: "glamping",
    tags: ["injros view", "glamping papua", "danau sentani", "weekend getaway", "papua travel"],
    publishedAt: new Date().toISOString(),
    author: "Injros View",
    featured: true,
  },
  {
    slug: "equipment-rental-sound-system-jayapura",
    title: "INPRO.ID Equipment Rental — Sound System, Lighting, LED Wall, dan Semua yang Dibutuhkan Event",
    excerpt: "Katalog lengkap equipment EO dengan harga jelas. Mulai dari sound system sampai stage structure.",
    content: `
<h2>Katalog Equipment Rental Papua Kreatif Group</h2>
<p>Plan sebuah event tapi bingung harus sewa alat ke mana? INPRO.ID оборудование lengkap dengan teknisi bersertifikat. Berikut price list terbaru:</p>

<h3>Sound System</h3>
<table>
<tr><td>Sound Small (&lt;200 pax)</td><td>Rp 3.500.000</td></tr>
<tr><td>Sound Medium (200-500 pax)</td><td>Rp 6.500.000</td></tr>
<tr><td>Sound Large (500+ pax)</td><td>Rp 12.000.000</td></tr>
<tr><td>Sound System 20KW VVIP</td><td>Rp 35.000.000</td></tr>
<tr><td>FOH Booth Mini</td><td>Rp 2.500.000</td></tr>
<tr><td>Mic Wireless</td><td>Rp 250.000/unit (maks 6/unit)</td></tr>
</table>

<h3>Lighting & Stage</h3>
<table>
<tr><td>LED Wall P3.9 Indoor</td><td>Rp 2.500.000/m²</td></tr>
<tr><td>LED Wall P3.9 Paket 40m²</td><td>Rp 100.000.000</td></tr>
<tr><td>Stage Lighting Professional</td><td>Rp 15.000.000</td></tr>
<tr><td>Moving Head</td><td>Rp 500.000/unit</td></tr>
<tr><td>Projektor + Screen</td><td>Rp 1.500.000</td></tr>
</table>

<h3>Panggung</h3>
<table>
<tr><td>3×4 m</td><td>Rp 5.000.000</td></tr>
<tr><td>4×6 m</td><td>Rp 6.500.000</td></tr>
<tr><td>6×8 m</td><td>Rp 12.000.000</td></tr>
<tr><td>8×10 m</td><td>Rp 18.000.000</td></tr>
<tr><td>10×12 m</td><td>Rp 25.000.000</td></tr>
</table>

<h3>Tenda & Furnitur</h3>
<table>
<tr><td>Tenda 5×5 m</td><td>Rp 1.200.000</td></tr>
<tr><td>Tenda 10×10 m</td><td>Rp 3.500.000</td></tr>
<tr><td>Tenda VIP 10×20 m</td><td>Rp 8.000.000</td></tr>
<tr><td>Kursi Plastik (per 100)</td><td>Rp 300.000</td></tr>
<tr><td>Kursi Chitose</td><td>Rp 25.000/unit</td></tr>
<tr><td>Kursi Sofa Set</td><td>Rp 800.000/set</td></tr>
</table>

<h3>Genset</h3>
<table>
<tr><td>15 KVA</td><td>Rp 4.500.000</td></tr>
<tr><td>25 KVA</td><td>Rp 2.500.000</td></tr>
<tr><td>35 KVA</td><td>Rp 8.500.000</td></tr>
<tr><td>50 KVA</td><td>Rp 4.500.000–8.500.000</td></tr>
<tr><td>80 KVA</td><td>Rp 12.000.000</td></tr>
<tr><td>120 KVA (2×60 KVA)</td><td>Rp 12.500.000 (incl. BBM + operator)</td></tr>
</table>

<p>Semua harga sudah termasuk PPN 12%. Booking: <strong>0812-4007-3217</strong></p>
    `,
    category: "equipment",
    tags: ["equipment rental", "sound system jayapura", "LED wall", "tenda papua", "INPRO.ID"],
    publishedAt: new Date().toISOString(),
    author: "INPRO.ID Rental",
    featured: false,
  },
  {
    slug: "cara-booking-vicca-sera-wedding-2026",
    title: "Cara Booking Vicca Sera Wedding Organizer di 2026 — Step by Step dari Tanya sampai Deal",
    excerpt: "Dari konsultasi gratis sampai hari-H, ini alur kerja Vicca Sera yang transparan dan profesional.",
    content: `
<h2>Step-by-Step Booking Vicca Sera WO</h2>
<p>Memilih Wedding Organizer itu seharusnya tidak bikin stress. Vicca Sera punya proses yang transparan — dari first consultation sampai hari-H, semuanya terencana dan bisa di-track oleh klien.</p>

<h3>Step 1: Initial Consultation (Gratis)</h3>
<p>Hubungi <strong>0852-4466-1150 (Bunda Vicca)</strong> via WhatsApp. Ceritakanconcept pernikahan, jumlah guest, dan budget. Tim Vicca Sera akan kasih gambaran paket yang cocok.</p>

<h3>Step 2: Site Survey & Quotation</h3>
<p>Tim akan turun ke lokasi untuk survey. Dalam 1×24 jam, quotation lengkap akan dikirim — mencakup semua item yang needed, timeline, dan SOP hari-H.</p>

<h3>Step 3: DP 30%</h3>
<p>Setelah quotation disetujui,client harus DP 30% dari total paket. Ini mengikat tanggal dan memastikan semua vendor dikoordinasikan.</p>

<h3>Step 4: Team Briefing & Preparation</h3>
<p>Vicca Sera akan melakukan internal briefing dengan semua vendor: dekor, caterer, photographer, MC, band, dan tim Dokumentasi.</p>

<h3>Step 5: Final Payment H-7</h3>
<p>Pelunasan dilakukan H-7 sebelum event. Setelah itu, tim akan memastikan semua readiness 100%.</p>

<h3>Step 6: Hari-H Execution</h3>
<p>Team Leader Vicca Sera akan stand-by sejak morning preparation. Semua berjalan sesuai schedule — dari prosesi adat sampai decompression.</p>

<h3>Step 7: Photo & Video Delivery</h3>
<p>Dokumentasi foto+video delivered dalam 2-4 minggu. Beberapa paket sudah include drone footage untuk cinematic result.</p>
    `,
    category: "wedding",
    tags: ["vicca sera", "booking WO", "wedding papua 2026", "wedding organizer jayapura"],
    publishedAt: new Date().toISOString(),
    author: "Vicca Sera WO",
    featured: true,
  },
  {
    slug: "papua-market-insights-2026",
    title: "Hotelier Papua Bergerak: Okupansi Hotel di Jayapura Naik 23% di Q1 2026",
    excerpt: "Sektor hospitality Papua menunjukkan growth signifikan. Apa yang drive kenaikan ini dan bagaimana dampaknya untuk industri event?",
    content: `
<h2>Hospitality Papua 2026: Momentum yang Perlu Dis乘</h2>
<p>Data terbaru menunjukkan peningkatan signifikan di sektor hospitality Papua. Okupansi hotel di Jayapura naik 23% di Q1 2026 — dan ini bukan angka random. Ini menunjukkan bahwa permintaan untuk accommodation berkualitas di tanah Papua sedang dalam wave yang nyata.</p>

<h3>What's Driving the Growth?</h3>
<ul>
<li><strong>Event Tourism:</strong> Dengan semakin banyak event pemerintah dan corporate yang mengangkat venue di Jayapura, demand untuk hotel meningkat</li>
<li><strong>Incentive Travel:</strong> Beberapa perusahaan multinasional mulai memilih Papua sebagai destination untuk incentive trip</li>
<li><strong>MICE Growth:</strong> Meeting, Incentive, Conference, Exhibition makin aktif — langsung berdampak ke sektor akomodasi</li>
</ul>

<h3>Impact ke Industri Event</h3>
<p>Ketika hospitality tumbuh, ekosistem event也跟着受益. Venue hotel yang previously idle sekarang mulai dibooking untuk corporate events, wedding, dan gathering. Ini menciptakan multiplier effect — photographer, caterer, EO, semua mendapatkan spillover benefit.</p>

<h3>Opportunity buat Brand Papua Kreatif</h3>
<p>Dengan Visera Gym yang sudah established, Injros View yang growing, dan INPRO.ID yang handle event logistics — Papua Kreatif Group berada di posisi strategis untuk capture pertumbuhan ini.</p>
    `,
    category: "papua",
    tags: ["papua economy", "hospitality papua", "MICE papua", "jayapura hotel", "market insights"],
    publishedAt: new Date().toISOString(),
    author: "Papua Kreatif Research",
    featured: false,
  },
  {
    slug: "tips-event-planning-di-papua",
    title: "7 Kesalahan Fatal dalam Event Planning di Papua (dan How to Avoid Them)",
    excerpt: "Planning event di tanah Papua punya tantangan unik. Ini adalah mistake yang sering dilakukan dan cara mengantisipasinya.",
    content: `
<h2>Event Planning Pitfalls yang Sering Terjadi di Papua</h2>
<p>Setiap region punya karakteristiknya sendiri dalam hal event planning. Papua — dengan geografi yang challenging, distribusi logistik yang complex, dan kultur adat yang perlu dihormati — punya set pitfall-nya sendiri. Berikut yang harus Kamu avoid:</p>

<h3>1. Underestimate Logistik</h3>
<p>Jarak di Papua itu tricky. Apa yang di Jakarta bisa selesai dalam 2 jam, di Papua bisa makan 5 jam karena kondisi jalan atau weather. Selalu add buffer time untuk logistics dan delivery.</p>

<h3>2. Ignore Adat Istiadat</h3>
<p>Pernikahan atau event formal di Papua biasanya punya protokol adat yang harus dihormati. Ini bukan optional — ini adalah core experience. Tim yang experienced akan tahu bagaimana mengintegrasikan modern event flow dengan adat yang berlaku.</p>

<h3>3. Tidak Punya Backup Plan untuk Weather</h3>
<p>Rain season di Papua bisa unpredictable. Outdoor event butuh contingency plan — tenda standby, indoor backup venue, atau schedule shift. Tanpa ini, satu hujan bisa destroy entire event.</p>

<h3>4. Picked Vendor Based on Price Alone</h3>
<p>Murah itu mahal kalau vendor-nya tidak reliable. Equipment yang murah sering breakdown, tim yang underpriced sering tidak show up. Invest di vendor yang punya track record dan bisa deliver under pressure.</p>

<h3>5. Skip the Coordination Meeting</h3>
<p>Many planner think they can handle everything via WhatsApp group. Reality: event yang complex butuh face-to-face coordination meeting, minimal H-3, dengan semua vendor. Ini adalah tempat di mana problem identified sebelum become disaster.</p>

<h3>6. Tidak Siapkan B.O.L.T (Budget, Outline, Lineitem, Timeline)</h3>
<p>Ini basic, tapi sering di-skip. Tanpa B.O.L.T., event planning jadi reactive 而不是 proaktif. Semua decision jadi berdasarkan feeling, bukan data.</p>

<h3>7. Forget About Data & Reporting</h3>
<p>Event selesai bukan berarti job done. Post-event report yang proper — termasuk attendance data, budget actual vs plan, dan lessons learned — adalah apa yang membedakan EO professional dari yang amateur.</p>
    `,
    category: "tips",
    tags: ["event planning papua", "tips EO", "event mistakes papua", "planning guide"],
    publishedAt: new Date().toISOString(),
    author: "Papua Kreatif Research",
    featured: false,
  },
];

// Get all articles, sorted by date
export function getAllArticles(): Article[] {
  return [...articleTemplates].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export function getArticleBySlug(slug: string): Article | undefined {
  return articleTemplates.find((a) => a.slug === slug);
}

export function getArticlesByCategory(category: string): Article[] {
  return articleTemplates.filter((a) => a.category === category);
}

export function getFeaturedArticles(): Article[] {
  return articleTemplates.filter((a) => a.featured);
}

export function getAllSlugs(): string[] {
  return articleTemplates.map((a) => a.slug);
}