import type { Metadata } from 'next';
import Link from 'next/link';
import { ArticleCard } from '@/components/ArticleCard';
import { NewsletterSignup } from '@/components/NewsletterSignup';

export const metadata: Metadata = {
  title: 'New Mom — Momhood | Newborn Care Tips India',
  description: 'Expert newborn care advice for Indian moms. From feeding to sleep, postpartum recovery, and bonding with your baby.',
  openGraph: {
    title: 'New Mom Articles — Momhood',
    url: 'https://momhood.in/category/new-mom',
  },
};

const articles = [
  {
    slug: 'first-48-hours-newborn',
    title: 'The First 48 Hours With Your Newborn: What Nobody Tells You',
    excerpt: "Everything changes when baby arrives. Here's what to expect in the first two days.",
    category: 'new-mom' as const,
    readTime: 10,
    author: 'Priya Sharma',
    publishedDate: '2024-03-10',
  },
];

export default function NewMomCategoryPage() {
  return (
    <>
      <section className="bg-new-mom py-12 md:py-16 border-b border-border">
        <div className="max-w-container mx-auto px-4 md:px-6">
          <h1 className="font-display font-bold text-h1 text-new-mom-text mb-2">
            New Mom
          </h1>
          <p className="text-new-mom-text text-body">
            Newborn care, feeding, sleep, postpartum recovery, and bonding with your baby—real advice for the first year.
          </p>
        </div>
      </section>

      <div className="max-w-container mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {articles.map((article) => (
            <ArticleCard key={article.slug} {...article} />
          ))}
        </div>

        <div className="text-center mb-12">
          <Link href="/blog" className="text-primary font-semibold hover:text-primary-light">
            View all articles →
          </Link>
        </div>
      </div>

      <NewsletterSignup />
    </>
  );
}
