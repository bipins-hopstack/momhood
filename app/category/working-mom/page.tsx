import type { Metadata } from 'next';
import Link from 'next/link';
import { ArticleCard } from '@/components/ArticleCard';
import { NewsletterSignup } from '@/components/NewsletterSignup';

export const metadata: Metadata = {
  title: 'Working Mom — Momhood | Career & Motherhood Balance',
  description: 'Expert tips for working moms juggling career and family. Pumping at work, time management, and guilt-free parenting choices.',
  openGraph: {
    title: 'Working Mom Articles — Momhood',
    url: 'https://momhood.in/category/working-mom',
  },
};

const articles = [
  {
    slug: 'pumping-at-work-guide',
    title: 'Pumping at Work: Your Rights, Gear, and Scheduling Guide for Indian Moms',
    excerpt: 'Know your rights under Indian law, master your pumping schedule, and maintain your supply while balancing career.',
    category: 'working-mom' as const,
    readTime: 12,
    author: 'Kavya Singh',
    publishedDate: '2024-02-28',
  },
];

export default function WorkingMomCategoryPage() {
  return (
    <>
      <section className="bg-working-mom py-12 md:py-16 border-b border-border">
        <div className="max-w-container mx-auto px-4 md:px-6">
          <h1 className="font-display font-bold text-h1 text-working-mom-text mb-2">
            Working Mom
          </h1>
          <p className="text-working-mom-text text-body">
            Balance motherhood and career. Pumping strategies, time management, and embracing your choices guilt-free.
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
