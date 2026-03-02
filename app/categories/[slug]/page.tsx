// app/categories/[slug]/page.tsx
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import {
  getCategoryBySlug,
  getArticlesByCategory,
  getCategories,
} from '@/lib/cosmic';
import ArticleCard from '@/components/ArticleCard';

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);

  if (!category) {
    return { title: 'Category Not Found — TechSmash' };
  }

  const name = category.metadata?.name || category.title;
  return {
    title: `${name} — TechSmash`,
    description: category.metadata?.description || `Browse ${name} articles on TechSmash.`,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const [articles, allCategories] = await Promise.all([
    getArticlesByCategory(category.id),
    getCategories(),
  ]);

  const otherCategories = allCategories.filter((c) => c.id !== category.id);
  const name = category.metadata?.name || category.title;
  const description = category.metadata?.description;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Category Header */}
      <div className="mb-10">
        <div className="flex items-center gap-2 text-sm text-gray-400 mb-3">
          <Link href="/categories" className="hover:text-accent-600 transition-colors">
            Categories
          </Link>
          <span>/</span>
          <span className="text-dark-700 font-medium">{name}</span>
        </div>
        <h1 className="text-4xl font-extrabold text-dark-700 mb-2">{name}</h1>
        {description && <p className="text-gray-500 text-lg">{description}</p>}
        <div className="mt-3 text-sm text-gray-400">
          {articles.length} article{articles.length !== 1 ? 's' : ''}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Articles */}
        <div className="lg:col-span-2">
          {articles.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {articles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-gray-50 rounded-xl">
              <div className="text-4xl mb-3">📭</div>
              <h3 className="text-lg font-bold text-gray-400 mb-1">
                No articles in this category
              </h3>
              <p className="text-gray-500 text-sm">Check back soon!</p>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <aside className="lg:col-span-1">
          {otherCategories.length > 0 && (
            <div className="bg-gray-50 rounded-xl p-6 sticky top-24">
              <h3 className="text-lg font-extrabold text-dark-700 mb-4">
                Other Categories
              </h3>
              <div className="space-y-2">
                {otherCategories.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/categories/${cat.slug}`}
                    className="block px-4 py-3 text-sm font-medium text-gray-600 hover:text-accent-700 hover:bg-white rounded-lg transition-all"
                  >
                    {cat.metadata?.name || cat.title}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}