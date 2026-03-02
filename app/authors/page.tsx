import type { Metadata } from 'next';
import Link from 'next/link';
import { getAuthors } from '@/lib/cosmic';

export const metadata: Metadata = {
  title: 'Authors — TechSmash',
  description: 'Meet the writers and journalists behind TechSmash.',
};

export default async function AuthorsPage() {
  const authors = await getAuthors();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-10">
        <h1 className="text-4xl font-extrabold text-dark-700 mb-2">Authors</h1>
        <p className="text-gray-500 text-lg">
          Meet the writers and journalists behind TechSmash.
        </p>
      </div>

      {authors.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {authors.map((author) => {
            const name = author.metadata?.name || author.title;
            const bio = author.metadata?.bio;
            const avatar = author.metadata?.avatar;
            const twitter = author.metadata?.twitter_handle;

            return (
              <Link
                key={author.id}
                href={`/authors/${author.slug}`}
                className="group bg-white rounded-xl border border-gray-200 hover:border-accent-300 hover:shadow-lg transition-all duration-300 overflow-hidden"
              >
                <div className="p-6 flex flex-col items-center text-center">
                  {avatar ? (
                    <img
                      src={`${avatar.imgix_url}?w=160&h=160&fit=crop&auto=format,compress`}
                      alt={name}
                      className="w-20 h-20 rounded-full object-cover mb-4 group-hover:scale-105 transition-transform duration-300"
                      width={80}
                      height={80}
                    />
                  ) : (
                    <div className="w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                      <span className="text-2xl font-bold text-accent-700">
                        {name.charAt(0)}
                      </span>
                    </div>
                  )}

                  <h2 className="text-lg font-bold text-dark-700 group-hover:text-accent-600 transition-colors">
                    {name}
                  </h2>

                  {twitter && (
                    <p className="text-sm text-gray-400 mt-1">@{twitter}</p>
                  )}

                  {bio && (
                    <p className="text-sm text-gray-500 mt-3 line-clamp-3 leading-relaxed">
                      {bio}
                    </p>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-20">
          <div className="text-6xl mb-4">✍️</div>
          <h2 className="text-2xl font-bold text-gray-400 mb-2">
            No authors yet
          </h2>
          <p className="text-gray-500">
            Authors will appear here once profiles are created.
          </p>
        </div>
      )}
    </div>
  );
}