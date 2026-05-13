import { getAllArticles, getArticleBySlug } from "@/lib/articles";
import Link from "next/link";

export async function generateStaticParams() {
  const articles = getAllArticles();
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Artikel Tidak Ditemukan" };
  return {
    title: `${article.title} — Papua Kreatif Blog`,
    description: article.excerpt,
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  const all = getAllArticles();

  if (!article) {
    return (
      <main className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white mb-4">Artikel Tidak Ditemukan</h1>
          <Link href="/blog" className="text-yellow-400 hover:underline">
            ← Kembali ke Blog
          </Link>
        </div>
      </main>
    );
  }

  const categoryColors: Record<string, string> = {
    wedding: "from-pink-500 to-rose-500",
    event: "from-blue-500 to-cyan-500",
    gym: "from-green-500 to-emerald-500",
    glamping: "from-amber-500 to-orange-500",
    equipment: "from-gray-500 to-slate-500",
    tips: "from-purple-500 to-violet-500",
    papua: "from-orange-500 to-red-500",
  };

  const related = all
    .filter((a) => a.slug !== slug && a.category === article.category)
    .slice(0, 3);

  return (
    <main className="min-h-screen bg-slate-900">
      {/* Back nav */}
      <div className="bg-slate-800/80 border-b border-slate-700 px-6 py-4">
        <div className="max-w-3xl mx-auto">
          <Link href="/blog" className="text-sm text-slate-400 hover:text-yellow-400 transition-colors">
            ← Semua Artikel
          </Link>
        </div>
      </div>

      {/* Hero */}
      <header className={`bg-gradient-to-br ${categoryColors[article.category] || "from-slate-700 to-slate-800"} py-16 px-6`}>
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <span className="text-xs font-bold bg-white/20 text-white px-4 py-1 rounded-full uppercase tracking-widest">
              {article.category}
            </span>
            {article.featured && (
              <span className="text-xs font-bold bg-yellow-400 text-slate-900 px-4 py-1 rounded-full">
                ★ Featured
              </span>
            )}
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-white leading-tight mb-6">
            {article.title}
          </h1>
          <p className="text-white/80 text-lg leading-relaxed mb-8">{article.excerpt}</p>
          <div className="flex items-center gap-4 text-white/70 text-sm">
            <span>✍️ {article.author}</span>
            <span>•</span>
            <span>
              📅{" "}
              {new Date(article.publishedAt).toLocaleDateString("id-ID", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </span>
          </div>
        </div>
      </header>

      {/* Content */}
      <article className="max-w-3xl mx-auto px-6 py-12">
        <div
          className="prose prose-invert prose-lg max-w-none"
          dangerouslySetInnerHTML={{ __html: article.content }}
        />

        {/* Tags */}
        <div className="mt-12 pt-8 border-t border-slate-800">
          <div className="flex flex-wrap gap-2">
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs bg-slate-800 text-slate-400 px-3 py-1 rounded-full border border-slate-700"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border border-yellow-500/20 rounded-2xl p-8 text-center">
          <h3 className="text-xl font-bold text-white mb-3">
            Konsultasi Gratis via WhatsApp
          </h3>
          <p className="text-slate-400 mb-6">
            Tim Papua Kreatif Group siap bantu kebutuhanmu — kapan saja.
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <a href="https://wa.me/6285244661150" className="px-5 py-3 bg-green-500 hover:bg-green-600 text-white font-bold rounded-full text-sm">
              Vicca Sera WO
            </a>
            <a href="https://wa.me/6281240073217" className="px-5 py-3 bg-blue-500 hover:bg-blue-600 text-white font-bold rounded-full text-sm">
              INPRO.ID EO
            </a>
            <a href="https://wa.me/6281248029156" className="px-5 py-3 bg-green-600 hover:bg-green-700 text-white font-bold rounded-full text-sm">
              Visera Gym
            </a>
          </div>
        </div>
      </article>

      {/* Related */}
      {related.length > 0 && (
        <section className="bg-slate-800/40 border-t border-slate-800 px-6 py-12">
          <div className="max-w-3xl mx-auto">
            <h3 className="text-xl font-bold text-white mb-6">Artikel Terkait</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/blog/${r.slug}`}
                  className="bg-slate-800/60 border border-slate-700 rounded-xl p-4 hover:border-yellow-500/40 transition-all group"
                >
                  <span className="text-xs text-slate-500 uppercase font-bold">{r.category}</span>
                  <h4 className="text-white font-semibold mt-2 text-sm group-hover:text-yellow-400 line-clamp-2">
                    {r.title}
                  </h4>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}