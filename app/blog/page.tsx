import type { Metadata } from 'next';
import Link from 'next/link';
import { ArticleCard } from '@/components/ArticleCard';
import { NewsletterSignup } from '@/components/NewsletterSignup';

export const metadata: Metadata = {
  title: 'All Articles — Momhood | Parenting Tips',
  description: 'Browse all expert-backed parenting articles on pregnancy, newborn care, toddlers, and working mom life. Find your answers here.',
  keywords: ['pregnancy tips', 'newborn care', 'toddler development', 'working mom', 'parenting advice India'],
  openGraph: {
    title: 'All Articles — Momhood',
    description: 'Expert-backed parenting advice for every stage',
    url: 'https://momhood.in/blog',
    type: 'website',
  },
};

// Mock data
const allArticles = [
  {
    slug: 'third-trimester-checklist',
    title: 'Your Complete Third Trimester Checklist: What to Pack, Plan & Prepare',
    excerpt: 'As you approach the finish line of pregnancy, this guide covers hospital selection, birth plan options, and what to pack.',
    category: 'pregnancy' as const,
    readTime: 8,
    author: 'Dr. Meera Kapoor',
    publishedDate: '2024-03-15',
  },
  {
    slug: 'first-48-hours-newborn',
    title: 'The First 48 Hours With Your Newborn: What Nobody Tells You',
    excerpt: "Everything changes when baby arrives. Here's what to expect in the first two days.",
    category: 'new-mom' as const,
    readTime: 10,
    author: 'Priya Sharma',
    publishedDate: '2024-03-10',
  },
  {
    slug: 'toddler-sleep-regression',
    title: 'Toddler Sleep Regression at 18 Months: Causes & Gentle Solutions',
    excerpt: "When your 18-month-old suddenly stops sleeping, it's not a step backward.",
    category: 'toddler' as const,
    readTime: 7,
    author: 'Anjali Desai',
    publishedDate: '2024-03-05',
  },
  {
    slug: 'pumping-at-work-guide',
    title: 'Pumping at Work: Your Rights, Gear, and Scheduling Guide for Indian Moms',
    excerpt: 'Know your rights under Indian law, master your pumping schedule, and maintain your supply while balancing career.',
    category: 'working-mom' as const,
    readTime: 12,
    author: 'Kavya Singh',
    publishedDate: '2024-02-28',
  },
  {
    slug: 'iron-rich-foods-pregnancy',
    title: 'Iron-Rich Foods for Pregnant Women: An Indian Kitchen Guide',
    excerpt: 'Combat pregnancy anemia with these iron-rich Indian foods and smart cooking methods.',
    category: 'pregnancy' as const,
    readTime: 9,
    author: 'Dr. Priya Nair',
    publishedDate: '2024-02-20',
  },
];

export default function BlogPage() {
  const categories = [
    { id: 'all', label: 'All Articles' },
    { id: 'pregnancy', label: 'Pregnancy' },
    { id: 'new-mom', label: 'New Mom' },
    { id: 'toddler', label: 'Toddler' },
    { id: 'working-mom', label: 'Working Mom' },
  ];

  return (
    <>
      {/* Header */}
      <section className="bg-bg-soft py-12 md:py-16 border-b border-border">
        <div className="max-w-container mx-auto px-4 md:px-6">
          <h1 className="font-display font-bold text-h1 text-text-dark mb-2">
            All Articles
          </h1>
          <p className="text-body text-text-mid">
            Expert advice for every stage of motherhood
          </p>
        </div>
      </section>

      <div className="max-w-container mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="md:col-span-3">
            {/* Filters */}
            <div className="mb-8 pb-8 border-b border-border">
              <h3 className="font-semibold text-text-dark mb-4">Filter by Category</h3>
              <div className="flex flex-wrap gap-3">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    className={`px-4 py-2 rounded-button text-sm font-medium transition ${
                      cat.id === 'all'
                        ? 'bg-primary text-white'
                        : 'bg-bg-soft text-text-mid hover:bg-secondary'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Sort */}
            <div className="mb-8 flex justify-between items-center">
              <h3 className="font-semibold text-text-dark">5 Articles</h3>
              <select className="px-4 py-2 rounded-button border border-border text-text-mid focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                <option>Latest</option>
                <option>Most Popular</option>
                <option>Editor's Pick</option>
              </select>
            </div>

            {/* Articles Grid */}
            <div className="grid grid-cols-1 gap-8 mb-12">
              {allArticles.map((article, index) => (
                <ArticleCard key={index} {...article} />
              ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center gap-2">
              <button className="px-4 py-2 rounded-button border border-border text-text-mid hover:bg-bg-soft transition disabled:opacity-50" disabled>
                Previous
              </button>
              <button className="px-4 py-2 rounded-button bg-primary text-white">
                1
              </button>
              <button className="px-4 py-2 rounded-button border border-border text-text-mid hover:bg-bg-soft">
                2
              </button>
              <button className="px-4 py-2 rounded-button border border-border text-text-mid hover:bg-bg-soft transition">
                Next
              </button>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="md:col-span-1">
            {/* Popular This Week */}
            <div className="bg-bg-soft p-6 rounded-card mb-8">
              <h3 className="font-semibold text-text-dark mb-4">Popular This Week</h3>
              <ul className="space-y-3">
                {allArticles.slice(0, 3).map((article, index) => (
                  <li key={index}>
                    <Link href={`/blog/${article.slug}`} className="text-sm text-primary hover:text-primary-light font-medium line-clamp-2">
                      {article.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter Mini */}
            <div className="bg-secondary p-6 rounded-card">
              <h3 className="font-semibold text-text-dark mb-3">Weekly Tips</h3>
              <p className="text-sm text-text-mid mb-4">
                Get expert advice delivered to your inbox.
              </p>
              <input
                type="email"
                placeholder="Your email"
                className="w-full px-3 py-2 rounded-button border border-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent mb-3"
              />
              <button className="w-full px-4 py-2 bg-primary text-white rounded-button font-semibold hover:bg-primary-light transition">
                Subscribe
              </button>
            </div>
          </aside>
        </div>
      </div>

      {/* Newsletter CTA */}
      <NewsletterSignup />
    </>
  );
}
