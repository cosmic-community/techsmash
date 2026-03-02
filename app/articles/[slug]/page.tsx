// app/articles/[slug]/page.tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getArticleBySlug, getArticles, formatDate, getMetafieldValue } from '@/lib/cosmic';
import ArticleCard from '@/components/ArticleCard';

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);

  if (!article) {
    return { title: 'Article Not Found — TechSmash' };
  }

  const headline = article.metadata?.headline || article.title;
  const excerpt = article.metadata?.excerpt || '';

  return {
    title: `${headline} — TechSmash`,
    description: excerpt,
    openGraph: {
      title: headline,
      description: excerpt,
      type: 'article',
      images: article.metadata?.featured_image
        ? [`${article.metadata.featured_image.imgix_url}?w=1200&h=630&fit=crop&auto=format,compress`]
        : [],
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const headline = article.metadata?.headline || article.title;
  const excerpt = article.metadata?.excerpt;
  const content = article.metadata?.content || article.content || '';
  const featuredImage = article.metadata?.featured_image;
  const author = article.metadata?.author;
  const category = article.metadata?.category;
  const statusTag = getMetafieldValue(article.metadata?.status_tag);

  // Fetch related articles
  const allArticles = await getArticles();
  const relatedArticles = allArticles
    .filter((a) => a.id !== article.id)
    .slice(0, 3);

  return (
    <article>
      {/* Article Header */}
      <header className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-6">
        <div className="flex items-center gap-3 mb-4">
          {category && (
            <Link
              href={`/categories/${category.slug}`}
              className="px-3 py-1 text-xs font-bold uppercase tracking-wider bg-accent/10 text-accent-700 hover:bg-accent hover:text-dark-700 rounded-full transition-all"
            >
              {category.metadata?.name || category.title}
            </Link>
          )}
          {statusTag && statusTag !== 'published' && (
            <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider bg-yellow-100 text-yellow-700 rounded-full">
              {statusTag}
            </span>
          )}
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-dark-700 leading-tight mb-4">
          {headline}
        </h1>

        {excerpt && (
          <p className="text-xl text-gray-500 leading-relaxed mb-6">
            {excerpt}
          </p>
        )}

        <div className="flex items-center gap-4 pb-6 border-b border-gray-200">
          {author && (
            <Link
              href={`/authors/${author.slug}`}
              className="flex items-center gap-3 group"
            >
              {author.metadata?.avatar ? (
                <img
                  src={`${author.metadata.avatar.imgix_url}?w=80&h=80&fit=crop&auto=format,compress`}
                  alt={author.metadata?.name || author.title}
                  className="w-10 h-10 rounded-full object-cover"
                  width={40}
                  height={40}
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                  <span className="text-sm font-bold text-accent-700">
                    {(author.metadata?.name || author.title).charAt(0)}
                  </span>
                </div>
              )}
              <div>
                <span className="text-sm font-semibold text-dark-700 group-hover:text-accent-600 transition-colors">
                  {author.metadata?.name || author.title}
                </span>
                {author.metadata?.twitter_handle && (
                  <p className="text-xs text-gray-400">
                    @{author.metadata.twitter_handle}
                  </p>
                )}
              </div>
            </Link>
          )}
          <div className="ml-auto text-sm text-gray-400">
            {formatDate(article.created_at)}
          </div>
        </div>
      </header>

      {/* Featured Image */}
      {featuredImage && (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
          <img
            src={`${featuredImage.imgix_url}?w=1600&h=800&fit=crop&auto=format,compress`}
            alt={headline}
            className="w-full rounded-xl shadow-lg"
            width={1600}
            height={800}
          />
        </div>
      )}

      {/* Article Content */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div
          className="article-content"
          dangerouslySetInnerHTML={{ __html: content }}
        />
      </div>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="bg-gray-50 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-extrabold text-dark-700 mb-8">
              More Stories
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedArticles.map((relatedArticle) => (
                <ArticleCard key={relatedArticle.id} article={relatedArticle} />
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}