import type { Metadata } from 'next';
import Link from 'next/link';
import { ArticleCard } from '@/components/ArticleCard';
import { NewsletterSignup } from '@/components/NewsletterSignup';

export const metadata: Metadata = {
  title: 'Toddler — Momhood | Toddler Development & Parenting Tips',
  description: 'Expert toddler parenting advice for Indian moms. Behavior, nutrition, sleep, milestones, and activities for ages 1–4.',
  openGraph: {
    title: 'Toddler Articles — Momhood',
    url: 'https://momhood.in/category/toddler',
  },
};

const articles = [
  {
    slug: 'toddler-sleep-regression',
    title: 'Toddler Sleep Regression at 18 Months: Causes & Gentle Solutions',
    excerpt: "When your 18-month-old suddenly stops sleeping, it's not a step backward.",
    category: 'toddler' as const,
    readTime: 7,
    author: 'Anjali Desai',
    publishedDate: '2024-03-05',
  },
];

export default function ToddlerCategoryPage() {
  return (
    <>
      <section className="bg-toddler py-12 md:py-16 border-b border-border">
        <div className="max-w-container mx-auto px-4 md:px-6">
          <h1 className="font-display font-bold text-h1 text-toddler-text mb-2">
            Toddler
          </h1>
          <p className="text-toddler-text text-body">
            Navigate toddler behavior, nutrition, milestones, and development with expert guidance for ages 1–4 years.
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
