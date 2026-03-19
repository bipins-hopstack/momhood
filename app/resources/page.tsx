import type { Metadata } from 'next';
import Link from 'next/link';
import { ArticleCard } from '@/components/ArticleCard';
import { NewsletterSignup } from '@/components/NewsletterSignup';

export const metadata: Metadata = {
  title: 'Resources — Free Downloads — Momhood',
  description: 'Download free pregnancy, newborn care, toddler, and working mom guides and checklists to support your parenting journey.',
  openGraph: {
    title: 'Free Resources — Momhood',
    url: 'https://momhood.in/resources',
  },
};

const resources = [
  { icon: '📋', title: 'Birth Plan Template', desc: 'Customize your birth preferences', category: 'Pregnancy' },
  { icon: '✅', title: 'First-Month Checklist', desc: 'Newborn essentials and preparations', category: 'Newborn' },
  { icon: '🥗', title: 'Toddler Meal Planner', desc: 'Nutritious meal ideas by age', category: 'Toddler' },
  { icon: '⏰', title: 'Working Mom Time-Block', desc: 'Balance work and motherhood', category: 'Working Mom' },
  { icon: '🧘', title: 'Postpartum Self-Care Guide', desc: 'Recovery and mental wellness', category: 'Self-Care' },
  { icon: '👶', title: 'Newborn Sleep Schedule', desc: 'Age-appropriate sleep patterns', category: 'Newborn' },
];

export default function ResourcesPage() {
  return (
    <>
      <section className="bg-bg-soft py-12 md:py-16 border-b border-border">
        <div className="max-w-container mx-auto px-4 md:px-6">
          <h1 className="font-display font-bold text-h1 text-text-dark mb-2">
            Free Resources & Guides
          </h1>
          <p className="text-body text-text-mid">
            Printable templates, checklists, and planners to support your motherhood journey
          </p>
        </div>
      </section>

      <div className="max-w-container mx-auto px-4 md:px-6 py-12 md:py-16">
        {/* Filters */}
        <div className="mb-12">
          <h3 className="font-semibold text-text-dark mb-4">Filter by Category</h3>
          <div className="flex flex-wrap gap-3">
            {['All', 'Pregnancy', 'Newborn', 'Toddler', 'Working Mom', 'Self-Care'].map((cat) => (
              <button
                key={cat}
                className={`px-4 py-2 rounded-button text-sm font-medium transition ${
                  cat === 'All'
                    ? 'bg-primary text-white'
                    : 'bg-bg-soft text-text-mid hover:bg-secondary'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Resources Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {resources.map((resource, index) => (
            <div key={index} className="p-6 bg-white rounded-card shadow-card hover:shadow-lg transition border border-border">
              <div className="flex items-start justify-between mb-4">
                <div className="text-4xl">{resource.icon}</div>
                <span className="text-xs font-semibold uppercase px-2 py-1 rounded-badge bg-bg-soft text-text-muted">
                  {resource.category}
                </span>
              </div>
              <h3 className="font-semibold text-text-dark mb-2">{resource.title}</h3>
              <p className="text-sm text-text-muted mb-4">{resource.desc}</p>
              <button className="w-full px-4 py-2 bg-primary text-white rounded-button text-sm font-semibold hover:bg-primary-light transition">
                Download Now
              </button>
            </div>
          ))}
        </div>
      </div>

      <NewsletterSignup />
    </>
  );
}
