// app/authors/[slug]/page.tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getAuthorBySlug, getArticlesByAuthor } from '@/lib/cosmic';
import ArticleCard from '@/components/ArticleCard';

interface AuthorPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: AuthorPageProps): Promise<Metadata> {
  const { slug } = await params;
  const author = await getAuthorBySlug(slug);

  if (!author) {
    return { title: 'Author Not Found — TechSmash' };
  }

  const name = author.metadata?.name || author.title;
  return {
    title: `${name} — TechSmash`,
    description: author.metadata?.bio || `Articles by ${name} on TechSmash.`,
  };
}

export default async function AuthorPage({ params }: AuthorPageProps) {
  const { slug } = await params;
  const author = await getAuthorBySlug(slug);

  if (!author) {
    notFound();
  }

  const articles = await getArticlesByAuthor(author.id);

  const name = author.metadata?.name || author.title;
  const bio = author.metadata?.bio;
  const avatar = author.metadata?.avatar;
  const twitter = author.metadata?.twitter_handle;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Author Profile Header */}
      <div className="bg-gradient-to-r from-dark-700 to-dark-500 rounded-2xl p-8 md:p-12 text-white mb-12">
        <div className="flex items-center gap-2 text-sm text-gray-400 mb-6">
          <Link
            href="/authors"
            className="hover:text-accent transition-colors"
          >
            Authors
          </Link>
          <span>/</span>
          <span className="text-gray-300">{name}</span>
        </div>

        <div className="flex flex-col md:flex-row items-start gap-8">
          {avatar ? (
            <img
              src={`${avatar.imgix_url}?w=240&h=240&fit=crop&auto=format,compress`}
              alt={name}
              className="w-28 h-28 md:w-32 md:h-32 rounded-full object-cover border-4 border-white/20 shadow-xl"
              width={128}
              height={128}
            />
          ) : (
            <div className="w-28 h-28 md:w-32 md:h-32 rounded-full bg-accent/20 flex items-center justify-center border-4 border-white/20">
              <span className="text-4xl font-bold text-accent">
                {name.charAt(0)}
              </span>
            </div>
          )}

          <div className="flex-1">
            <h1 className="text-3xl md:text-4xl font-extrabold mb-2">
              {name}
            </h1>

            {twitter && (
              <a
                href={`https://twitter.com/${twitter}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-accent hover:text-accent-300 transition-colors mb-4"
              >
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
                @{twitter}
              </a>
            )}

            {bio && (
              <p className="text-gray-300 leading-relaxed max-w-2xl">{bio}</p>
            )}

            <div className="mt-4 text-sm text-gray-400">
              {articles.length} article{articles.length !== 1 ? 's' : ''}{' '}
              published
            </div>
          </div>
        </div>
      </div>

      {/* Author Articles */}
      <div>
        <h2 className="text-2xl font-extrabold text-dark-700 mb-8">
          Articles by {name}
        </h2>

        {articles.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-gray-50 rounded-xl">
            <div className="text-4xl mb-3">📝</div>
            <h3 className="text-lg font-bold text-gray-400 mb-1">
              No articles yet
            </h3>
            <p className="text-gray-500 text-sm">
              {name} hasn&apos;t published any articles yet.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}