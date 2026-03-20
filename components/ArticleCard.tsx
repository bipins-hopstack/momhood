import Link from 'next/link';
import Image from 'next/image';
import { CategoryBadge } from './CategoryBadge';

interface ArticleCardProps {
  slug: string;
  title: string;
  excerpt: string;
  category: 'pregnancy' | 'new-mom' | 'toddler' | 'working-mom';
  readTime: number;
  author: string;
  publishedDate: string;
  featured?: boolean;
  image?: string;
}

export function ArticleCard({
  slug,
  title,
  excerpt,
  category,
  readTime,
  author,
  publishedDate,
  featured = false,
  image,
}: ArticleCardProps) {
  const cardGradient = {
    'pregnancy': 'from-pregnancy to-amber-100',
    'new-mom': 'from-new-mom to-pink-100',
    'toddler': 'from-toddler to-green-100',
    'working-mom': 'from-working-mom to-blue-100',
  }[category];

  return (
    <Link href={`/blog/${slug}`}>
      <article className="group bg-white rounded-card overflow-hidden shadow-card hover:shadow-lg transition border border-border h-full cursor-pointer">
        {/* Card Image */}
        <div className="w-full h-48 md:h-56 bg-gray-200 relative overflow-hidden">
          {image ? (
            <Image
              src={image}
              alt={title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover group-hover:scale-105 transition duration-300"
            />
          ) : (
            <div className={`w-full h-full bg-gradient-to-br ${cardGradient}`}>
              {/* SVG Pattern Placeholder */}
              <svg className="w-full h-full opacity-10" viewBox="0 0 200 200">
                <defs>
                  <pattern id="pattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                    <circle cx="20" cy="20" r="15" fill="currentColor" />
                  </pattern>
                </defs>
                <rect x="0" y="0" width="200" height="200" fill="url(#pattern)" />
              </svg>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Category Badge */}
          <CategoryBadge category={category} />

          {/* Title */}
          <h3 className="font-display font-bold text-h3 text-text-dark mt-3 mb-3 group-hover:text-primary transition line-clamp-2">
            {title}
          </h3>

          {/* Excerpt */}
          <p className="text-body text-text-mid mb-4 line-clamp-2">
            {excerpt}
          </p>

          {/* Metadata */}
          <div className="flex items-center justify-between text-xs text-text-muted border-t border-border pt-3">
            <span>{readTime} min read</span>
            <span>{new Date(publishedDate).toLocaleDateString('en-IN', { 
              year: 'numeric', 
              month: 'short', 
              day: 'numeric' 
            })}</span>
          </div>

          {/* Author */}
          <p className="text-caption text-text-muted mt-3">By {author}</p>
        </div>
      </article>
    </Link>
  );
}
