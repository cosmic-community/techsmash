import type { Metadata } from 'next';
import Link from 'next/link';
import { getCategories } from '@/lib/cosmic';

export const metadata: Metadata = {
  title: 'Categories — TechSmash',
  description: 'Browse tech news categories on TechSmash.',
};

const categoryColors = [
  'from-accent-500 to-accent-700',
  'from-blue-500 to-blue-700',
  'from-purple-500 to-purple-700',
  'from-orange-500 to-orange-700',
  'from-pink-500 to-pink-700',
  'from-teal-500 to-teal-700',
  'from-red-500 to-red-700',
  'from-indigo-500 to-indigo-700',
];

export default async function CategoriesPage() {
  const categories = await getCategories();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-10">
        <h1 className="text-4xl font-extrabold text-dark-700 mb-2">
          Categories
        </h1>
        <p className="text-gray-500 text-lg">
          Explore tech news by topic.
        </p>
      </div>

      {categories.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <Link
              key={category.id}
              href={`/categories/${category.slug}`}
              className="group relative overflow-hidden rounded-xl aspect-[4/3] shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${categoryColors[index % categoryColors.length]} group-hover:scale-110 transition-transform duration-500`}
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
              <div className="relative h-full flex flex-col justify-end p-6">
                <h2 className="text-xl font-extrabold text-white mb-1">
                  {category.metadata?.name || category.title}
                </h2>
                {category.metadata?.description && (
                  <p className="text-sm text-white/80 line-clamp-2">
                    {category.metadata.description}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <div className="text-6xl mb-4">🏷️</div>
          <h2 className="text-2xl font-bold text-gray-400 mb-2">
            No categories yet
          </h2>
          <p className="text-gray-500">
            Categories will appear here once content is added.
          </p>
        </div>
      )}
    </div>
  );
}