import Link from 'next/link';
import type { ArticleObject } from '@/types';
import { getMetafieldValue, timeAgo } from '@/lib/cosmic';

interface ArticleCardProps {
  article: ArticleObject;
  variant?: 'default' | 'compact' | 'featured';
}

export default function ArticleCard({
  article,
  variant = 'default',
}: ArticleCardProps) {
  const category = article.metadata?.category;
  const author = article.metadata?.author;
  const featuredImage = article.metadata?.featured_image;
  const headline = article.metadata?.headline || article.title;
  const excerpt = article.metadata?.excerpt;
  const statusTag = getMetafieldValue(article.metadata?.status_tag);

  if (variant === 'featured') {
    return (
      <article className="group relative">
        <Link href={`/articles/${article.slug}`} className="block">
          <div className="relative aspect-[16/9] md:aspect-[21/9] overflow-hidden rounded-xl bg-gray-100">
            {featuredImage ? (
              <img
                src={`${featuredImage.imgix_url}?w=1400&h=600&fit=crop&auto=format,compress`}
                alt={headline}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                width={1400}
                height={600}
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-accent-500 to-accent-700 flex items-center justify-center">
                <span className="text-6xl font-black text-white/20">TS</span>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
              {category && (
                <span className="inline-block px-3 py-1 text-xs font-bold uppercase tracking-wider bg-accent text-dark-700 rounded-full mb-3">
                  {category.metadata?.name || category.title}
                </span>
              )}

              <h2 className="text-2xl md:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-3 group-hover:text-accent-200 transition-colors">
                {headline}
              </h2>

              {excerpt && (
                <p className="text-base md:text-lg text-gray-300 line-clamp-2 max-w-3xl mb-4">
                  {excerpt}
                </p>
              )}

              <div className="flex items-center gap-3 text-sm text-gray-400">
                {author && (
                  <>
                    {author.metadata?.avatar && (
                      <img
                        src={`${author.metadata.avatar.imgix_url}?w=48&h=48&fit=crop&auto=format,compress`}
                        alt={author.metadata?.name || author.title}
                        className="w-6 h-6 rounded-full object-cover"
                        width={24}
                        height={24}
                      />
                    )}
                    <span className="font-medium text-gray-300">
                      {author.metadata?.name || author.title}
                    </span>
                    <span className="text-gray-500">·</span>
                  </>
                )}
                <span>{timeAgo(article.created_at)}</span>
                {statusTag && statusTag !== 'published' && (
                  <>
                    <span className="text-gray-500">·</span>
                    <span className="px-2 py-0.5 text-xs font-semibold uppercase bg-yellow-500/20 text-yellow-300 rounded">
                      {statusTag}
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>
        </Link>
      </article>
    );
  }

  if (variant === 'compact') {
    return (
      <article className="group flex gap-4">
        {featuredImage && (
          <Link
            href={`/articles/${article.slug}`}
            className="shrink-0 w-24 h-24 sm:w-28 sm:h-28 overflow-hidden rounded-lg bg-gray-100"
          >
            <img
              src={`${featuredImage.imgix_url}?w=224&h=224&fit=crop&auto=format,compress`}
              alt={headline}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              width={112}
              height={112}
            />
          </Link>
        )}
        <div className="flex-1 min-w-0">
          {category && (
            <Link
              href={`/categories/${category.slug}`}
              className="text-xs font-bold uppercase tracking-wider text-accent-600 hover:text-accent-500 transition-colors"
            >
              {category.metadata?.name || category.title}
            </Link>
          )}
          <Link href={`/articles/${article.slug}`} className="block mt-1">
            <h3 className="text-sm sm:text-base font-bold text-dark-700 line-clamp-2 group-hover:text-accent-600 transition-colors leading-snug">
              {headline}
            </h3>
          </Link>
          <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
            {author && (
              <>
                <span className="font-medium">
                  {author.metadata?.name || author.title}
                </span>
                <span>·</span>
              </>
            )}
            <span>{timeAgo(article.created_at)}</span>
          </div>
        </div>
      </article>
    );
  }

  // Default variant
  return (
    <article className="group">
      <Link href={`/articles/${article.slug}`} className="block">
        <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-gray-100 mb-4">
          {featuredImage ? (
            <img
              src={`${featuredImage.imgix_url}?w=800&h=500&fit=crop&auto=format,compress`}
              alt={headline}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              width={400}
              height={250}
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
              <span className="text-4xl font-black text-gray-400/50">TS</span>
            </div>
          )}
        </div>
      </Link>

      <div>
        {category && (
          <Link
            href={`/categories/${category.slug}`}
            className="text-xs font-bold uppercase tracking-wider text-accent-600 hover:text-accent-500 transition-colors"
          >
            {category.metadata?.name || category.title}
          </Link>
        )}

        <Link href={`/articles/${article.slug}`} className="block mt-1.5">
          <h3 className="text-lg font-bold text-dark-700 line-clamp-2 group-hover:text-accent-600 transition-colors leading-snug">
            {headline}
          </h3>
        </Link>

        {excerpt && (
          <p className="text-sm text-gray-500 line-clamp-2 mt-2 leading-relaxed">
            {excerpt}
          </p>
        )}

        <div className="flex items-center gap-2 mt-3 text-xs text-gray-500">
          {author && (
            <>
              {author.metadata?.avatar && (
                <img
                  src={`${author.metadata.avatar.imgix_url}?w=40&h=40&fit=crop&auto=format,compress`}
                  alt={author.metadata?.name || author.title}
                  className="w-5 h-5 rounded-full object-cover"
                  width={20}
                  height={20}
                />
              )}
              <Link
                href={`/authors/${author.slug}`}
                className="font-medium hover:text-accent-600 transition-colors"
              >
                {author.metadata?.name || author.title}
              </Link>
              <span>·</span>
            </>
          )}
          <span>{timeAgo(article.created_at)}</span>
        </div>
      </div>
    </article>
  );
}