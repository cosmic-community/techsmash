import type { Metadata } from 'next';
import { getArticles } from '@/lib/cosmic';
import ArticleCard from '@/components/ArticleCard';

export const metadata: Metadata = {
  title: 'Latest Articles — TechSmash',
  description: 'Browse the latest tech news, startup coverage, and industry analysis on TechSmash.',
};

export default async function ArticlesPage() {
  const articles = await getArticles();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-10">
        <h1 className="text-4xl font-extrabold text-dark-700 mb-2">
          Latest Articles
        </h1>
        <p className="text-gray-500 text-lg">
          All the latest tech news, startup stories, and industry analysis.
        </p>
      </div>

      {articles.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <div className="text-6xl mb-4">📰</div>
          <h2 className="text-2xl font-bold text-gray-400 mb-2">
            No articles yet
          </h2>
          <p className="text-gray-500">
            Check back soon for the latest tech news.
          </p>
        </div>
      )}
    </div>
  );
}