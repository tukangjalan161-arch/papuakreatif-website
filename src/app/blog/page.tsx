import { getAllArticles } from "@/lib/articles";
import Link from "next/link";

export const metadata = {
  title: "Blog — Papua Kreatif Group",
  description: "Tips, inspirasi, dan insight dari Vicca Sera Wedding Organizer, INPRO.ID Event Organizer, Visera Gym, dan Injros View.",
};

export default function BlogPage() {
  const articles = getAllArticles();

  const categories = ["all", "wedding", "event", "gym", "glamping", "equipment", "tips", "papua"];

  const categoryColors: Record<string, string> = {
    wedding: "bg-pink-100 text-pink-800",
    event: "bg-blue-100 text-blue-800",
    gym: "bg-green-100 text-green-800",
    glamping: "bg-amber-100 text-amber-800",
    equipment: "bg-gray-100 text-gray-800",
    tips: "bg-purple-100 text-purple-800",
    papua: "bg-orange-100 text-orange-800",
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <section className="bg-gradient-to-r from-yellow-500 to-orange-500 py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <p className="text-xs font-bold tracking-widest text-white/80 uppercase mb-2">Papua Kreatif Group</p>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4">Blog & Artikel</h1>
          <p className="text-white/90 text-lg max-w-2xl">
            Tips, inspirasi, dan insight seputar wedding, event, fitness, dan glamping di tanah Papua. 
            Updated setiap hari oleh tim profesional kami.
          </p>
        </div>
      </section>

      {/* Stats Bar */}
      <div className="bg-slate-800/80 backdrop-blur border-b border-slate-700 px-6 py-4">
        <div className="max-w-5xl mx-auto flex gap-8 text-sm">
          <span className="text-slate-400">
            <span className="text-white font-bold">{articles.length}</span> Artikel
          </span>
          <span className="text-slate-400">
            <span className="text-white font-bold">7</span> Kategori
          </span>
          <span className="text-slate-400">
            <span className="text-yellow-400 font-bold">✓</span> Auto-updated setiap hari
          </span>
        </div>
      </div>

      {/* Articles Grid */}
      <section className="max-w-5xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article, i) => (
            <Link
              key={article.slug}
              href={`/blog/${article.slug}`}
              className="group bg-slate-800/60 backdrop-blur border border-slate-700 rounded-2xl overflow-hidden hover:border-yellow-500/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-yellow-500/10"
            >
              {/* Category badge */}
              <div className="p-6 pb-4">
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${categoryColors[article.category] || "bg-gray-100 text-gray-800"}`}>
                    {article.category.toUpperCase()}
                  </span>
                  {article.featured && (
                    <span className="text-xs font-bold text-yellow-400 bg-yellow-400/10 px-3 py-1 rounded-full">
                      ★ FEATURED
                    </span>
                  )}
                </div>
                <h2 className="text-lg font-bold text-white group-hover:text-yellow-400 transition-colors line-clamp-3 leading-snug">
                  {article.title}
                </h2>
                <p className="text-slate-400 text-sm mt-3 line-clamp-3 leading-relaxed">
                  {article.excerpt}
                </p>
              </div>

              {/* Footer */}
              <div className="px-6 py-4 border-t border-slate-700/50 flex items-center justify-between">
                <span className="text-xs text-slate-500">{article.author}</span>
                <span className="text-xs text-slate-500">
                  {new Date(article.publishedAt).toLocaleDateString("id-ID", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 bg-gradient-to-r from-slate-800 to-slate-900 border border-slate-700 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold text-white mb-3">
            Butuh Konsultasi Gratis?
          </h3>
          <p className="text-slate-400 mb-6">
            Tim kami siap bantu dengan kebutuhan wedding, event, gym membership, atau glamping booking.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://wa.me/6285244661150"
              target="_blank"
              className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-bold rounded-full transition-colors"
            >
              Vicca Sera WO
            </a>
            <a
              href="https://wa.me/6281240073217"
              target="_blank"
              className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-bold rounded-full transition-colors"
            >
              INPRO.ID EO
            </a>
            <a
              href="https://wa.me/6281248029156"
              target="_blank"
              className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-bold rounded-full transition-colors"
            >
              Visera Gym
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}