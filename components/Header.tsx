import Link from 'next/link';
import { getCategories } from '@/lib/cosmic';
import MobileMenu from '@/components/MobileMenu';

export default async function Header() {
  const categories = await getCategories();

  return (
    <header className="bg-dark-700 text-white sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top bar */}
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-accent rounded-md flex items-center justify-center font-black text-dark-700 text-lg group-hover:scale-110 transition-transform">
              T
            </div>
            <span className="text-xl font-extrabold tracking-tight">
              Tech<span className="text-accent">Smash</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link
              href="/articles"
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
            >
              Latest
            </Link>
            <Link
              href="/categories"
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
            >
              Categories
            </Link>
            <Link
              href="/authors"
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
            >
              Authors
            </Link>
          </nav>

          <MobileMenu />
        </div>

        {/* Category bar */}
        {categories.length > 0 && (
          <div className="hidden md:flex items-center gap-1 pb-3 -mt-1 overflow-x-auto scrollbar-hide">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/categories/${category.slug}`}
                className="px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gray-400 hover:text-accent hover:bg-dark-600 rounded-full transition-all whitespace-nowrap"
              >
                {category.metadata?.name || category.title}
              </Link>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}