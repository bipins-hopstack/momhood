import type { Metadata } from 'next';
import Link from 'next/link';
import { ArticleCard } from '@/components/ArticleCard';
import { NewsletterSignup } from '@/components/NewsletterSignup';

export const metadata: Metadata = {
  title: 'Pregnancy — Momhood | Pregnancy Tips & Guides India',
  description: 'Expert pregnancy guidance for Indian women. From conception to delivery—trimesters, nutrition, complications, and preparation.',
  openGraph: {
    title: 'Pregnancy Articles — Momhood',
    url: 'https://momhood.in/category/pregnancy',
  },
};

const articles = [
  {
    slug: 'third-trimester-checklist',
    title: 'Your Complete Third Trimester Checklist: What to Pack, Plan & Prepare',
    excerpt: 'Hospital selection, birth preferences, and final preparations.',
    category: 'pregnancy' as const,
    readTime: 8,
    author: 'Dr. Meera Kapoor',
    publishedDate: '2024-03-15',
  },
  {
    slug: 'iron-rich-foods-pregnancy',
    title: 'Iron-Rich Foods for Pregnant Women: An Indian Kitchen Guide',
    excerpt: 'Combat pregnancy anemia with these iron-rich Indian foods.',
    category: 'pregnancy' as const,
    readTime: 9,
    author: 'Dr. Priya Nair',
    publishedDate: '2024-02-20',
  },
];

export default function PregnancyCategoryPage() {
  return (
    <>
      <section className="bg-pregnancy py-12 md:py-16 border-b border-border">
        <div className="max-w-container mx-auto px-4 md:px-6">
          <h1 className="font-display font-bold text-h1 text-pregnancy-text mb-2">
            Pregnancy
          </h1>
          <p className="text-pregnancy-text text-body">
            Navigate all three trimesters with expert guidance on nutrition, health, preparation, and what to expect.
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
