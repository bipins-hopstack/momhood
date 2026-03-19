import type { Metadata } from 'next';
import Link from 'next/link';
import { CategoryBadge } from '@/components/CategoryBadge';
import { Callout } from '@/components/Callout';
import { ArticleCard } from '@/components/ArticleCard';
import { NewsletterSignup } from '@/components/NewsletterSignup';

export const metadata: Metadata = {
  title: 'Your Complete Third Trimester Checklist — Momhood | Pregnancy Guide',
  description: 'Hospital selection, birth preferences, what to pack for labor. Complete third trimester guide for Indian pregnant women.',
  keywords: ['third trimester', 'pregnancy checklist', 'birth preparation', 'labor preparation'],
  openGraph: {
    title: 'Your Complete Third Trimester Checklist',
    description: 'Everything you need to know about the third trimester of pregnancy',
    url: 'https://momhood.in/blog/third-trimester-checklist',
    type: 'article',
  },
};

// Mock article data
const article = {
  slug: 'third-trimester-checklist',
  title: 'Your Complete Third Trimester Checklist: What to Pack, Plan & Prepare',
  category: 'pregnancy' as const,
  readTime: 8,
  author: 'Dr. Meera Kapoor',
  publishedDate: '2024-03-15',
  reviews: 'Dr. Priya Sharma, OBGYN',
};

const relatedArticles = [
  {
    slug: 'first-48-hours-newborn',
    title: 'The First 48 Hours With Your Newborn',
    excerpt: 'What to expect after birth.',
    category: 'new-mom' as const,
    readTime: 10,
    author: 'Priya Sharma',
    publishedDate: '2024-03-10',
  },
  {
    slug: 'iron-rich-foods-pregnancy',
    title: 'Iron-Rich Foods for Pregnant Women',
    excerpt: 'Combat pregnancy anemia.',
    category: 'pregnancy' as const,
    readTime: 9,
    author: 'Dr. Priya Nair',
    publishedDate: '2024-02-20',
  },
  {
    slug: 'toddler-sleep-regression',
    title: 'Toddler Sleep Regression at 18 Months',
    excerpt: 'Sleep challenges explained.',
    category: 'toddler' as const,
    readTime: 7,
    author: 'Anjali Desai',
    publishedDate: '2024-03-05',
  },
];

export default function ArticlePage() {
  return (
    <>
      {/* Breadcrumb */}
      <nav className="bg-white py-4 border-b border-border">
        <div className="max-w-container mx-auto px-4 md:px-6">
          <div className="flex items-center gap-2 text-sm text-text-muted">
            <Link href="/" className="text-primary hover:underline">Home</Link>
            <span>/</span>
            <Link href="/category/pregnancy" className="text-primary hover:underline">Pregnancy</Link>
            <span>/</span>
            <span className="text-text-mid font-medium truncate">{article.title}</span>
          </div>
        </div>
      </nav>

      {/* Article Header */}
      <article className="max-w-3xl mx-auto px-4 md:px-6 py-8 md:py-12">
        {/* Category & Title */}
        <div className="mb-6">
          <CategoryBadge category={article.category} />
          <h1 className="font-display font-bold text-display text-text-dark mt-4 mb-4">
            {article.title}
          </h1>
        </div>

        {/* Metadata */}
        <div className="border-b border-border pb-6 mb-8">
          <div className="flex flex-wrap items-center gap-4 text-sm text-text-muted mb-2">
            <span>{article.readTime} min read</span>
            <span>•</span>
            <span>{new Date(article.publishedDate).toLocaleDateString('en-IN', { 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}</span>
            <span>•</span>
            <span>By {article.author}</span>
          </div>
          <div className="text-sm text-accent font-medium">
            ✓ Fact-checked by {article.reviews}
          </div>
        </div>

        {/* Table of Contents */}
        <details className="mb-8 p-4 bg-bg-soft rounded-card">
          <summary className="font-semibold text-text-dark cursor-pointer">Table of Contents</summary>
          <ul className="mt-4 space-y-2 text-sm text-text-mid">
            <li><a href="#what-to-pack" className="text-primary hover:underline">What to Pack for Hospital</a></li>
            <li><a href="#choose-hospital" className="text-primary hover:underline">Choosing Your Hospital</a></li>
            <li><a href="#birth-preferences" className="text-primary hover:underline">Birth Preferences & Birth Plan</a></li>
            <li><a href="#wellness-tips" className="text-primary hover:underline">Wellness Tips for Third Trimester</a></li>
            <li><a href="#final-checks" className="text-primary hover:underline">Final Pre-Labor Checks</a></li>
          </ul>
        </details>

        {/* Article Content */}
        <div className="prose prose-lg max-w-none">
          <section id="what-to-pack" className="mb-8">
            <h2 className="font-display font-bold text-h2 text-text-dark mb-4">
              What to Pack for Hospital
            </h2>
            <p className="text-body text-text-mid mb-4">
              Your hospital bag should be ready by week 36 of pregnancy. Here's a comprehensive checklist to help you prepare without overpacking.
            </p>

            <Callout type="checklist" title="Hospital Bag Essentials">
              <ul className="list-inside space-y-2">
                <li>2-3 comfortable nightgowns (front-opening for easy nursing)</li>
                <li>Warm robe or cardigan</li>
                <li>Maternity pads (heavy flow)</li>
                <li>Comfortable going-home outfit</li>
                <li>Toiletries and medications</li>
                <li>Phone charger and entertainment</li>
              </ul>
            </Callout>

            <p className="text-body text-text-mid mt-4">
              Many hospitals in India provide basic supplies, but it's wise to have your own for comfort and hygiene.
            </p>
          </section>

          <section id="choose-hospital" className="mb-8">
            <h2 className="font-display font-bold text-h2 text-text-dark mb-4">
              Choosing Your Hospital
            </h2>
            <p className="text-body text-text-mid mb-4">
              By the third trimester, you should have finalized your delivery plan. Here are key factors to consider:
            </p>

            <div className="space-y-4 mb-6">
              <div className="p-4 bg-bg-soft rounded-lg">
                <h3 className="font-semibold text-text-dark mb-2">Proximity & Accessibility</h3>
                <p className="text-text-mid text-sm">Choose a hospital within 20-30 minutes of your home. Traffic delays during labor are stressful.</p>
              </div>
              <div className="p-4 bg-bg-soft rounded-lg">
                <h3 className="font-semibold text-text-dark mb-2">NICU Facilities</h3>
                <p className="text-text-mid text-sm">Ensure the hospital has a Neonatal Intensive Care Unit, even if complications are unlikely.</p>
              </div>
              <div className="p-4 bg-bg-soft rounded-lg">
                <h3 className="font-semibold text-text-dark mb-2">Your Doctor's Privileges</h3>
                <p className="text-text-mid text-sm">Confirm that your OB-GYN has privileges at your chosen hospital.</p>
              </div>
            </div>

            <Callout type="tip" title="Pro Tip">
              Visit the hospital's labor ward in advance. Ask about their policies on partners, birth positions, and pain management options.
            </Callout>
          </section>

          <section id="birth-preferences" className="mb-8">
            <h2 className="font-display font-bold text-h2 text-text-dark mb-4">
              Birth Preferences & Birth Plan
            </h2>
            <p className="text-body text-text-mid mb-4">
              A birth preference document communicates your wishes to your healthcare team. It's flexible—labor doesn't always go as planned.
            </p>

            <Callout type="warning" title="Important Note">
              Your birth preferences are a guide, not a guarantee. Medical circumstances may require changes. Discuss flexibility with your doctor beforehand.
            </Callout>

            <p className="text-body text-text-mid mt-4">
              Include your preferences on topics like pain management (epidural vs. natural), immediate skin-to-skin contact, delayed cord clamping, and whether you want your partner present during all stages.
            </p>
          </section>

          <section id="wellness-tips" className="mb-8">
            <h2 className="font-display font-bold text-h2 text-text-dark mb-4">
              Wellness Tips for Third Trimester
            </h2>

            <Callout type="checklist">
              <ul className="list-inside space-y-2">
                <li><strong>Keep moving:</strong> Gentle walks help position baby and ease labor</li>
                <li><strong>Pelvic floor exercises:</strong> Kegels strengthen muscles for labor and recovery</li>
                <li><strong>Sleep on your left:</strong> Improves blood flow to the baby</li>
                <li><strong>Swelling management:</strong> Elevate feet, stay hydrated, limit salt</li>
                <li><strong>Prenatal check-ups:</strong> Don't skip them—they monitor baby's growth and position</li>
              </ul>
            </Callout>
          </section>

          <section id="final-checks" className="mb-8">
            <h2 className="font-display font-bold text-h2 text-text-dark mb-4">
              Final Pre-Labor Checks
            </h2>
            <p className="text-body text-text-mid mb-4">
              In your final weeks, prioritize these essential tasks:
            </p>

            <Callout type="download">
              <strong>Download our "40 Days Before Due Date" checklist</strong> – a printable guide covering hospital tours, documentation, partner preparation, and home setup.
            </Callout>
          </section>
        </div>

        {/* Article Footer */}
        <div className="border-t border-b border-border py-8 my-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <button className="flex items-center justify-center gap-2 px-4 py-3 bg-green-50 text-green-700 rounded-button font-semibold hover:bg-green-100 transition">
              <span>📱</span> Share on WhatsApp
            </button>
            <button className="flex items-center justify-center gap-2 px-4 py-3 bg-red-50 text-red-700 rounded-button font-semibold hover:bg-red-100 transition">
              <span>📌</span> Save to Pinterest
            </button>
            <button className="flex items-center justify-center gap-2 px-4 py-3 bg-blue-50 text-blue-700 rounded-button font-semibold hover:bg-blue-100 transition">
              <span>🔗</span> Copy Link
            </button>
          </div>
        </div>

        {/* Author Bio */}
        <div className="p-6 bg-bg-soft rounded-card mb-8">
          <div className="flex gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
              MK
            </div>
            <div>
              <h3 className="font-semibold text-text-dark mb-1">Dr. Meera Kapoor</h3>
              <p className="text-sm text-text-muted mb-2">
                Board-certified OBGYN with 12+ years of experience in maternal and prenatal care. Dr. Kapoor specializes in high-risk pregnancies and is passionate about making pregnancy information accessible and culturally relevant for Indian women.
              </p>
              <p className="text-xs text-primary font-medium">View all articles →</p>
            </div>
          </div>
        </div>

        {/* Medical Disclaimer */}
        <div className="p-4 bg-red-50 border border-red-200 rounded-card mb-8 text-sm text-red-900">
          <p className="font-semibold mb-2">Medical Disclaimer</p>
          <p>
            The information on momhood.in is for general informational and educational purposes only. It does not constitute medical advice. Always consult a qualified doctor or healthcare professional before making health decisions for yourself or your child.
          </p>
        </div>

        {/* Newsletter CTA */}
        <div className="p-6 bg-secondary rounded-card text-center mb-12">
          <h3 className="font-display font-bold text-h3 text-text-dark mb-2">
            Don't Miss New Articles
          </h3>
          <p className="text-text-mid mb-4">
            Subscribe to get expert-backed pregnancy tips weekly.
          </p>
          <div className="flex flex-col md:flex-row gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-2 rounded-button border border-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            />
            <button className="px-6 py-2 bg-primary text-white rounded-button font-semibold hover:bg-primary-light transition whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      <section className="max-w-container mx-auto px-4 md:px-6 py-12 md:py-16 bg-white">
        <h2 className="font-display font-bold text-h2 text-text-dark mb-8">
          Related Articles
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {relatedArticles.map((article, index) => (
            <ArticleCard key={index} {...article} />
          ))}
        </div>
      </section>

      {/* Final Newsletter */}
      <NewsletterSignup />
    </>
  );
}
