import type { Metadata } from 'next';
import Link from 'next/link';
import { ArticleCard } from '@/components/ArticleCard';
import { TopicHub } from '@/components/TopicHub';
import { NewsletterSignup } from '@/components/NewsletterSignup';

export const metadata: Metadata = {
  title: 'Momhood — Every Mom Deserves a Village | Parenting Tips India',
  description: 'Expert-backed parenting advice for pregnancy, newborn care, toddlers, and working moms in India. Join 10,000+ moms supported by Momhood.',
  keywords: ['parenting tips India', 'new mom advice', 'pregnancy guide India', 'working mom tips', 'toddler care'],
  openGraph: {
    title: 'Momhood — Every Mom Deserves a Village',
    description: 'Expert-backed parenting advice for every stage of motherhood.',
    url: 'https://momhood.in',
    type: 'website',
    images: [
      {
        url: 'https://momhood.in/og/home.png',
        width: 1200,
        height: 630,
      },
    ],
  },
};

// Mock article data
const featuredArticles = [
  {
    slug: 'third-trimester-checklist',
    title: 'Your Complete Third Trimester Checklist: What to Pack, Plan & Prepare',
    excerpt: 'As you approach the finish line of pregnancy, this guide covers hospital selection, birth plan options, and what to pack for labor.',
    category: 'pregnancy' as const,
    readTime: 8,
    author: 'Dr. Meera Kapoor',
    publishedDate: '2024-03-15',
  },
  {
    slug: 'first-48-hours-newborn',
    title: 'The First 48 Hours With Your Newborn: What Nobody Tells You',
    excerpt: "Everything changes when baby arrives. Here's what to expect in the first two days—the messy, beautiful, overwhelming moments.",
    category: 'new-mom' as const,
    readTime: 10,
    author: 'Priya Sharma',
    publishedDate: '2024-03-10',
  },
  {
    slug: 'toddler-sleep-regression',
    title: 'Toddler Sleep Regression at 18 Months: Causes & Gentle Solutions',
    excerpt: "When your 18-month-old suddenly stops sleeping, it's not a step backward. Here's what's happening and how to handle it with patience.",
    category: 'toddler' as const,
    readTime: 7,
    author: 'Anjali Desai',
    publishedDate: '2024-03-05',
  },
];

const trendingArticles = [
  { ...featuredArticles[0], featured: false },
  { ...featuredArticles[1], featured: false },
  { ...featuredArticles[2], featured: false },
];

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-light to-secondary py-16 md:py-24">
        <div className="max-w-container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Hero Content */}
            <div>
              <h1 className="font-display font-bold text-display text-white mb-4">
                Every mom deserves a village
              </h1>
              <p className="text-lg md:text-body text-white mb-6 opacity-95">
                Expert advice, real experiences, and support for every chapter of motherhood—from pregnancy to working mom life.
              </p>
              <div className="flex flex-col md:flex-row gap-4">
                <Link
                  href="/blog"
                  className="px-8 py-3 bg-white text-primary rounded-button font-semibold hover:bg-bg shadow-md transition text-center"
                >
                  Explore Articles
                </Link>
                <a
                  href="#newsletter"
                  className="px-8 py-3 border-2 border-white text-white rounded-button font-semibold hover:bg-white hover:text-primary transition"
                >
                  Join Our Newsletter
                </a>
              </div>
            </div>

            {/* Hero Illustration */}
            <div className="relative h-64 md:h-80 flex items-center justify-center">
              <svg className="w-full h-full max-w-md" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
                {/* Abstract mother figure */}
                <circle cx="200" cy="100" r="40" fill="#FFFFFF" opacity="0.9" />
                <path d="M200 140 Q160 180 160 240 Q160 280 200 290 Q240 280 240 240 Q240 180 200 140" fill="#FFFFFF" opacity="0.9" />
                <path d="M160 180 L120 160 L130 200 Z" fill="#FFFFFF" opacity="0.8" />
                <path d="M240 180 L280 160 L270 200 Z" fill="#FFFFFF" opacity="0.8" />
                
                {/* Decorative circles */}
                <circle cx="100" cy="80" r="20" fill="#FFFFFF" opacity="0.4" />
                <circle cx="300" cy="120" r="30" fill="#FFFFFF" opacity="0.3" />
                <circle cx="80" cy="250" r="25" fill="#FFFFFF" opacity="0.35" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Topic Hub */}
      <TopicHub />

      {/* Trust Bar */}
      <section className="bg-accent py-8 md:py-12">
        <div className="max-w-container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="text-white">
              <div className="text-4xl font-bold mb-2">✓</div>
              <p className="font-semibold">Expert-Reviewed Content</p>
              <p className="text-sm opacity-90 mt-1">Written and fact-checked by healthcare professionals</p>
            </div>
            <div className="text-white">
              <div className="text-4xl font-bold mb-2">⭐</div>
              <p className="font-semibold">10,000+ Moms Supported</p>
              <p className="text-sm opacity-90 mt-1">Real advice from a trusted parenting community</p>
            </div>
            <div className="text-white">
              <div className="text-4xl font-bold mb-2">✓</div>
              <p className="font-semibold">Pediatrician-Backed Tips</p>
              <p className="text-sm opacity-90 mt-1">Every article aligns with modern best practices</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Articles */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-container mx-auto px-4 md:px-6">
          <h2 className="font-display font-bold text-h1 text-text-dark mb-2 text-center">
            Featured Articles
          </h2>
          <p className="text-center text-text-mid mb-10">
            Our most-read guides to help you navigate motherhood with confidence
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
            {featuredArticles.map((article, index) => (
              <ArticleCard key={index} {...article} featured={true} />
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/blog"
              className="inline-block px-8 py-3 border-2 border-primary text-primary rounded-button font-semibold hover:bg-primary hover:text-white transition"
            >
              View All Articles
            </Link>
          </div>
        </div>
      </section>

      {/* Audience Pathways */}
      <section className="py-12 md:py-16 bg-bg-soft">
        <div className="max-w-container mx-auto px-4 md:px-6">
          <h2 className="font-display font-bold text-h1 text-text-dark mb-10 text-center">
            Find Your Path
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Link href="/category/pregnancy" className="group">
              <div className="p-6 bg-pregnancy rounded-card shadow-card group-hover:shadow-lg transition">
                <div className="text-4xl mb-3">🤰</div>
                <h3 className="font-display font-bold text-h3 text-pregnancy-text mb-2">
                  I'm Pregnant
                </h3>
                <p className="text-sm text-pregnancy-text opacity-90">
                  Trimesters, nutrition, birth options, and what to expect
                </p>
              </div>
            </Link>

            <Link href="/category/new-mom" className="group">
              <div className="p-6 bg-new-mom rounded-card shadow-card group-hover:shadow-lg transition">
                <div className="text-4xl mb-3">👶</div>
                <h3 className="font-display font-bold text-h3 text-new-mom-text mb-2">
                  Baby is 0–12 Months
                </h3>
                <p className="text-sm text-new-mom-text opacity-90">
                  Newborn care, feeding, sleep, and postpartum recovery
                </p>
              </div>
            </Link>

            <Link href="/category/toddler" className="group">
              <div className="p-6 bg-toddler rounded-card shadow-card group-hover:shadow-lg transition">
                <div className="text-4xl mb-3">🚶</div>
                <h3 className="font-display font-bold text-h3 text-toddler-text mb-2">
                  I Have a Toddler
                </h3>
                <p className="text-sm text-toddler-text opacity-90">
                  Milestones, nutrition, behavior, and developmental activities
                </p>
              </div>
            </Link>

            <Link href="/category/working-mom" className="group">
              <div className="p-6 bg-working-mom rounded-card shadow-card group-hover:shadow-lg transition">
                <div className="text-4xl mb-3">💼</div>
                <h3 className="font-display font-bold text-h3 text-working-mom-text mb-2">
                  I'm a Working Mom
                </h3>
                <p className="text-sm text-working-mom-text opacity-90">
                  Pumping, time management, guilt-free choices, and balance
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Editor's Picks */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-container mx-auto px-4 md:px-6">
          <h2 className="font-display font-bold text-h2 text-text-dark mb-8">
            Editor's Picks This Week
          </h2>

          <div className="overflow-x-auto pb-4">
            <div className="flex gap-6 min-w-full md:min-w-fit">
              {trendingArticles.map((article, index) => (
                <div key={index} className="flex-shrink-0 w-80">
                  <ArticleCard {...article} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Free Resources CTA */}
      <section className="py-12 md:py-16 bg-bg-soft">
        <div className="max-w-container mx-auto px-4 md:px-6">
          <h2 className="font-display font-bold text-h1 text-text-dark mb-2 text-center">
            Free Guides to Help You Thrive
          </h2>
          <p className="text-center text-text-mid mb-10">
            Download our most popular templates and checklists
          </p>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
            {[
              { icon: '📋', title: 'Birth Plan Template', desc: 'Customize your birth preferences' },
              { icon: '✅', title: 'First-Month Checklist', desc: 'Newborn essentials & preparations' },
              { icon: '🥗', title: 'Toddler Meal Planner', desc: 'Nutritious meal ideas by age' },
              { icon: '⏰', title: 'Working Mom Time-Block', desc: 'Balance work & motherhood' },
            ].map((resource, index) => (
              <div key={index} className="p-6 bg-white rounded-card shadow-card text-center">
                <div className="text-4xl mb-3">{resource.icon}</div>
                <h3 className="font-semibold text-text-dark mb-2">{resource.title}</h3>
                <p className="text-sm text-text-muted mb-4">{resource.desc}</p>
                <Link
                  href="/resources"
                  className="inline-block px-4 py-2 bg-primary text-white rounded-button text-sm font-semibold hover:bg-primary-light transition"
                >
                  Get Now
                </Link>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/resources"
              className="inline-block px-8 py-3 border-2 border-primary text-primary rounded-button font-semibold hover:bg-primary hover:text-white transition"
            >
              Browse All Resources
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <div id="newsletter">
        <NewsletterSignup />
      </div>
    </>
  );
}
