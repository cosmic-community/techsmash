import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-dark-700 text-gray-400 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-accent rounded-md flex items-center justify-center font-black text-dark-700 text-lg">
                T
              </div>
              <span className="text-xl font-extrabold text-white tracking-tight">
                Tech<span className="text-accent">Smash</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed max-w-md">
              TechSmash delivers the latest technology news, startup coverage,
              and industry analysis. Stay ahead with breaking stories from the
              world of tech.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Navigation
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/articles"
                  className="text-sm hover:text-accent transition-colors"
                >
                  Latest Articles
                </Link>
              </li>
              <li>
                <Link
                  href="/categories"
                  className="text-sm hover:text-accent transition-colors"
                >
                  Categories
                </Link>
              </li>
              <li>
                <Link
                  href="/authors"
                  className="text-sm hover:text-accent transition-colors"
                >
                  Authors
                </Link>
              </li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              About
            </h3>
            <ul className="space-y-2">
              <li>
                <span className="text-sm">
                  Powered by{' '}
                  <a
                    href="https://www.cosmicjs.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent hover:underline"
                  >
                    Cosmic
                  </a>
                </span>
              </li>
              <li>
                <span className="text-sm">
                  Built with{' '}
                  <a
                    href="https://nextjs.org"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent hover:underline"
                  >
                    Next.js
                  </a>
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-dark-500 mt-10 pt-8 text-center text-xs">
          <p>
            &copy; {new Date().getFullYear()} TechSmash. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}