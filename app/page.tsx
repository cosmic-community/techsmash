import { getArticles, getCategories } from '@/lib/cosmic';
import ArticleCard from '@/components/ArticleCard';
import Link from 'next/link';

export default async function HomePage() {
  const [articles, categories] = await Promise.all([
    getArticles(),
    getCategories(),
  ]);

  const featuredArticle = articles[0];
  const latestArticles = articles.slice(1, 7);
  const sidebarArticles = articles.slice(7, 12);

  return (
    <div>
      {/* Hero / Featured Article */}
      {featuredArticle && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8">
          <ArticleCard article={featuredArticle} variant="featured" />
        </section>
      )}

      {/* Latest Articles Grid + Sidebar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-extrabold text-dark-700">Latest</h2>
          <Link
            href="/articles"
            className="text-sm font-semibold text-accent-600 hover:text-accent-500 transition-colors"
          >
            View all →
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main grid */}
          <div className="lg:col-span-2">
            {latestArticles.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {latestArticles.map((article) => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>
            ) : (
              <p className="text-gray-500">No articles yet.</p>
            )}
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-1">
            {/* Trending */}
            {sidebarArticles.length > 0 && (
              <div className="mb-10">
                <h3 className="text-lg font-extrabold text-dark-700 mb-5 pb-2 border-b-2 border-accent">
                  Trending
                </h3>
                <div className="space-y-5">
                  {sidebarArticles.map((article, index) => (
                    <div key={article.id} className="flex gap-3">
                      <span className="text-3xl font-black text-gray-200 leading-none w-8 shrink-0">
                        {(index + 1).toString().padStart(2, '0')}
                      </span>
                      <ArticleCard article={article} variant="compact" />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Categories */}
            {categories.length > 0 && (
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-lg font-extrabold text-dark-700 mb-4">
                  Categories
                </h3>
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <Link
                      key={category.id}
                      href={`/categories/${category.slug}`}
                      className="px-3 py-1.5 text-xs font-bold uppercase tracking-wider bg-white text-gray-600 hover:bg-accent hover:text-dark-700 rounded-full border border-gray-200 hover:border-accent transition-all duration-200"
                    >
                      {category.metadata?.name || category.title}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </section>
    </div>
  );
}