# Momhood Content Management Guide

Complete instructions for managing, creating, and publishing content on Momhood.

---

## Quick Start: Adding a New Article

### 5-Minute Quick Version

1. Duplicate `/Users/bipin/momhood/app/blog/third-trimester-checklist/page.tsx`
2. Rename file to `/app/blog/[your-article-slug]/page.tsx`
3. Update metadata: title, description, category, author date, read time
4. Replace content sections
5. Run `npm run dev` to test locally
6. Commit to git, push to GitHub — deployment happens automatically

---

## Complete Article Creation Workflow

### Step 1: Plan Your Article

**Before writing, define:**

| Element | Example |
|---------|---------|
| **Title** | "The First 48 Hours With Your Newborn: Essential Tips for New Parents" |
| **Slug** | `first-48-hours-newborn` (used in URL) |
| **Category** | `new-mom` |
| **Primary Keyword** | "newborn care", "first days with baby" |
| **Target Audience** | New mothers, ages 22–40, first-time parents |
| **Word Count** | 1,500–2,500 words (optimal for SEO) |
| **Read Time** | ~8 minutes |
| **Author** | Priya Sharma, Dr. Meera Kapoor, etc. |
| **Publish Date** | YYYY-MM-DD format |

---

### Step 2: Create File Structure

Create directory:
```bash
mkdir -p app/blog/[your-article-slug]
touch app/blog/[your-article-slug]/page.tsx
```

**Note:** Replace `[your-article-slug]` with your slug (e.g., `first-48-hours-newborn`)

---

### Step 3: Write the Article

Use this template:

```tsx
import { Metadata } from 'next';
import Link from 'next/link';
import { CategoryBadge } from '@/components/CategoryBadge';
import { Callout } from '@/components/Callout';
import { ArticleCard } from '@/components/ArticleCard';
import { NewsletterSignup } from '@/components/NewsletterSignup';

export const metadata: Metadata = {
  title: 'The First 48 Hours With Your Newborn — Momhood | Newborn Care Tips',
  description: 'Essential tips for the first days with your newborn. Hospital discharge preparation, feeding, sleep, bonding, and what to expect. Expert guide for new moms.',
  keywords: ['newborn care', 'first days with baby', 'new parent tips', 'baby sleep', 'newborn feeding'],
  openGraph: {
    title: 'The First 48 Hours With Your Newborn',
    description: 'Essential tips for the first days with your newborn...',
    url: 'https://momhood.in/blog/first-48-hours-newborn',
    type: 'article',
    authors: ['Priya Sharma'],
    publishedTime: '2024-03-15T00:00:00Z',
    tags: ['New Mom', 'Newborn Care', 'Parenting Tips'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The First 48 Hours With Your Newborn',
    description: 'Essential tips for the first days with your newborn...',
  },
};

export default function Article() {
  return (
    <main className="min-h-screen bg-bg">
      {/* BREADCRUMB */}
      <section className="bg-bg-soft border-b border-border">
        <div className="max-w-4xl mx-auto px-4 md:px-6 py-4">
          <nav className="flex items-center gap-2 text-sm">
            <Link href="/" className="text-primary hover:underline">Home</Link>
            <span className="text-text-light">/</span>
            <Link href="/blog" className="text-primary hover:underline">Articles</Link>
            <span className="text-text-light">/</span>
            <Link href="/category/new-mom" className="text-primary hover:underline">New Mom</Link>
            <span className="text-text-light">/</span>
            <span className="text-text-dark font-medium">The First 48 Hours With Your Newborn</span>
          </nav>
        </div>
      </section>

      {/* ARTICLE HEADER */}
      <section className="max-w-4xl mx-auto px-4 md:px-6 py-12">
        <div className="mb-6">
          <CategoryBadge category="new-mom" />
        </div>
        
        <h1 className="font-display font-bold text-4xl md:text-5xl text-text-dark mb-4 leading-tight">
          The First 48 Hours With Your Newborn: Essential Tips for New Parents
        </h1>

        <p className="text-lg text-text-light mb-8 max-w-2xl">
          Your baby is finally here. You're home. And for many new parents, those first 48 hours feel like a whirlwind. In this guide, we break down what to expect, how to stay calm, and what actually requires your attention—from feeding to sleep to recovery.
        </p>

        {/* METADATA ROW */}
        <div className="flex flex-wrap items-center gap-6 text-sm text-text-light border-t border-b border-border py-4 mb-8">
          <div className="flex items-center gap-2">
            <span className="font-medium">By</span>
            <span className="text-text-dark">Priya Sharma</span>
          </div>
          <div>
            <span className="font-medium">Published </span>
            <time dateTime="2024-03-15">March 15, 2024</time>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-primary">✓</span>
            <span className="font-medium">Reviewed by Dr. Meera Kapoor, Pediatrician</span>
          </div>
          <div>
            <span className="font-medium">Read time: </span>
            <span>~8 minutes</span>
          </div>
        </div>

        {/* TABLE OF CONTENTS */}
        <details className="bg-bg-soft p-4 rounded-card mb-8 cursor-pointer group" open>
          <summary className="font-semibold text-lg flex items-center gap-2 list-none">
            <span className="group-open:rotate-90 transition-transform">▶</span>
            Table of Contents
          </summary>
          <nav className="mt-4 ml-6 space-y-2">
            <a href="#section1" className="text-primary hover:underline block">1. What to Expect First 24 Hours</a>
            <a href="#section2" className="text-primary hover:underline block">2. Feeding Your Newborn</a>
            <a href="#section3" className="text-primary hover:underline block">3. Sleep & Rest Patterns</a>
            <a href="#section4" className="text-primary hover:underline block">4. Postpartum Recovery Checklist</a>
            <a href="#section5" className="text-primary hover:underline block">5. When to Call the Doctor</a>
          </nav>
        </details>

        {/* ARTICLE BODY */}
        <article className="prose-custom">
          {/* SECTION 1 */}
          <section id="section1" className="mb-10">
            <h2 className="font-display font-bold text-3xl text-text-dark mb-4">What to Expect the First 24 Hours</h2>
            
            <p className="text-body text-text-dark mb-4 leading-relaxed">
              The first moments after delivery are a blur of emotions, medical checks, and paperwork. Here's what actually happens:
            </p>

            <p className="text-body text-text-dark mb-4 leading-relaxed">
              <strong>Immediately after delivery:</strong> Your baby will be cleaned, weighed, and undergo initial health checks (Apgar score). You may hold your baby within minutes if both you and baby are stable. This skin-to-skin contact is powerful for bonding and regulates baby's temperature.
            </p>

            <p className="text-body text-text-dark mb-4 leading-relaxed">
              <strong>First feeding:</strong> If you plan to breastfeed, the medical staff will help position your baby within the first hour. Colostrum (thick, nutrient-rich first milk) is typically all baby needs—don't panic if baby seems sleepy.
            </p>

            <Callout
              type="tip"
              title="💡 Pro Tip: Take Notes"
              content="Ask hospital staff for printouts of baby's vitals (weight, length, head circumference). You'll want these for first doctor visits and baby photos!"
            />

            <p className="text-body text-text-dark mb-4 leading-relaxed">
              <strong>Room-in vs. Nursery:</strong> Many hospitals offer rooming-in (baby sleeps in your room). This is safer (reduces SIDS risk) and makes night feedings easier. Request this if available.
            </p>
          </section>

          {/* SECTION 2 */}
          <section id="section2" className="mb-10">
            <h2 className="font-display font-bold text-3xl text-text-dark mb-4">Feeding Your Newborn</h2>
            
            <p className="text-body text-text-dark mb-4 leading-relaxed">
              Newborns eat frequently—typically every 2–3 hours. Don't stress about amounts. Here's what's normal:
            </p>

            <Callout
              type="checklist"
              title="✓ Breastfeeding Checklist"
              content={
                <ul className="list-disc list-inside space-y-2">
                  <li>Baby latches deeply (mouth covers most of areola, not just nipple)</li>
                  <li>Sucking rhythm: slow, deep sucks with occasional pauses</li>
                  <li>You hear swallows (optional, but reassuring)</li>
                  <li>Feeding duration: 10–20 minutes per breast</li>
                  <li>Babies wet 6+ diapers daily by day 5 (counting begins day 1)</li>
                </ul>
              }
            />

            <p className="text-body text-text-dark mb-4 leading-relaxed">
              <strong>If bottle feeding:</strong> Follow prepared formula instructions precisely. Newborns typically take 30–60 mL per feeding initially, increasing gradually. Always respond to hunger cues, not just time intervals.
            </p>

            <Callout
              type="warning"
              title="⚠️ Red Flag"
              content="If baby seems unable to feed, is extremely sleepy, or has less than 3 wet diapers by day 3, call your doctor immediately. Newborn jaundice can worsen quickly."
            />
          </section>

          {/* SECTION 3 */}
          <section id="section3" className="mb-10">
            <h2 className="font-display font-bold text-3xl text-text-dark mb-4">Sleep & Rest Patterns</h2>
            
            <p className="text-body text-text-dark mb-4 leading-relaxed">
              Newborns sleep 16–18 hours per day, but in short bursts. Your sleep will be fragmented. This is completely normal.
            </p>

            <p className="text-body text-text-dark mb-4 leading-relaxed">
              <strong>Safe sleep basics:</strong>
            </p>

            <ul className="list-disc list-inside space-y-2 text-body text-text-dark mb-6">
              <li>On back, on a firm, flat surface (crib, bassinet, play yard)</li>
              <li>Nothing else in crib (no pillows, blankets, bumpers)</li>
              <li>Alone (not in your bed) but in your room for first 6–12 months</li>
              <li>Keep room cool (around 68–72°F), use sleep sack not blankets</li>
            </ul>

            <Callout
              type="download"
              title="📥 Download: Newborn Sleep Schedule Template"
              content="Track when baby sleeps, eats, and has wet/dirty diapers. Helps you spot patterns and gives pediatrician valuable info. Download below (PDF)."
            />

            <p className="text-body text-text-dark mb-4 leading-relaxed">
              <strong>Your sleep survival guide:</strong> Make a deal with your partner: take shifts (one sleeps while one watches baby) so each gets 3–4 hour blocks. Exhaustion is real, and breaks help mental health.
            </p>
          </section>

          {/* SECTION 4 */}
          <section id="section4" className="mb-10">
            <h2 className="font-display font-bold text-3xl text-text-dark mb-4">Postpartum Recovery Checklist for Mom</h2>
            
            <p className="text-body text-text-dark mb-4 leading-relaxed">
              The first 48 hours are also critical for your recovery. Don't ignore your own needs:
            </p>

            <Callout
              type="checklist"
              title="✓ Mom Recovery Checklist"
              content={
                <ul className="list-disc list-inside space-y-2">
                  <li>Pain management: Take prescribed meds on schedule (don't wait for pain to peak)</li>
                  <li>Bleeding: Expect heavy flow (like heavy period). If bleeding soaks pad in <1 hour, notify staff</li>
                  <li>Pee & poop: Both might be scary post-delivery. They're necessary for healing</li>
                  <li>Perineal care: Use peri bottle, ice packs, sit on pillow if you tore or had episiotomy</li>
                  <li>Eat & hydrate: Your body needs fuel, especially if breastfeeding</li>
                  <li>Ask for help: Don't hesitate to call nurse for medication, catheter issues, or concerns</li>
                </ul>
              }
            />

            <Callout
              type="warning"
              title="⚠️ When to Alert Medical Staff"
              content="Chest pain, shortness of breath, excessive bleeding, foul-smelling discharge, or severe dizziness need immediate attention. These could indicate postpartum complications."
            />
          </section>

          {/* SECTION 5 */}
          <section id="section5" className="mb-10">
            <h2 className="font-display font-bold text-3xl text-text-dark mb-4">When to Call the Doctor</h2>
            
            <p className="text-body text-text-dark mb-4 leading-relaxed">
              Baby's first days involve rapid changes. Some are normal, some need medical attention:
            </p>

            <div className="overflow-x-auto mb-6">
              <table className="w-full border border-border">
                <thead className="bg-bg-soft">
                  <tr>
                    <th className="border border-border px-4 py-2 text-left font-semibold">Sign</th>
                    <th className="border border-border px-4 py-2 text-left font-semibold">Normal or Concerning?</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-border px-4 py-2">Yellow skin (within first 24–72 hours)</td>
                    <td className="border border-border px-4 py-2">Normal jaundice, needs monitoring. After 72 hours → Call doctor</td>
                  </tr>
                  <tr className="bg-bg-soft">
                    <td className="border border-border px-4 py-2">Fever (rectal temp ≥38°C)</td>
                    <td className="border border-border px-4 py-2">⚠️ Call doctor immediately</td>
                  </tr>
                  <tr>
                    <td className="border border-border px-4 py-2">Baby appears lethargic, hard to wake</td>
                    <td className="border border-border px-4 py-2">⚠️ Call doctor immediately</td>
                  </tr>
                  <tr className="bg-bg-soft">
                    <td className="border border-border px-4 py-2">Black/tarry poop (first 2 days)</td>
                    <td className="border border-border px-4 py-2">✓ Normal meconium</td>
                  </tr>
                  <tr>
                    <td className="border border-border px-4 py-2">Grunting, flaring nostrils, fast breathing</td>
                    <td className="border border-border px-4 py-2">⚠️ Call doctor immediately</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <Callout
              type="tip"
              title="💡 Keep Doctor's Number Handy"
              content="Program pediatrician's number (not main hospital) in your phone before discharge. Also ask for on-call doctor's number for nights/weekends."
            />
          </section>
        </article>

        {/* AUTHOR BIO */}
        <section className="bg-bg-soft p-6 md:p-8 rounded-card my-12">
          <h3 className="font-semibold text-lg mb-3">About the Author</h3>
          <div className="flex gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0">
              <span className="text-white font-bold text-lg">PS</span>
            </div>
            <div>
              <p className="font-semibold text-text-dark mb-1">Priya Sharma</p>
              <p className="text-text-light text-sm">
                Postpartum doula with 8 years of experience supporting first-time parents. Trained in lactation support and newborn care. Mother of two herself.
              </p>
            </div>
          </div>
        </section>

        {/* MEDICAL DISCLAIMER */}
        <section className="bg-yellow-50 border-l-4 border-yellow-500 p-4 my-8 rounded">
          <p className="text-sm text-yellow-900">
            <strong>Medical Disclaimer:</strong> This article is for informational purposes only and should not replace professional medical advice. Always consult with your pediatrician or healthcare provider for concerns about your baby's health. Every baby is unique, and what's "normal" varies.
          </p>
        </section>

        {/* NEWSLETTER CTA */}
        <section className="bg-gradient-to-r from-primary-light to-secondary rounded-card p-8 md:p-12 mb-12 text-white">
          <h3 className="font-display text-2xl font-bold mb-3">
            New mom? You're not alone.
          </h3>
          <p className="mb-6 opacity-90">
            Get weekly tips, real experiences, and expert advice delivered to your inbox. Unsubscribe anytime.
          </p>
          <NewsletterSignup />
        </section>

        {/* RELATED ARTICLES */}
        <section className="mb-12">
          <h3 className="font-display font-bold text-2xl mb-6">Related Articles</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <ArticleCard
              title="Breastfeeding Guide: Latch, Supply, Common Problems (Solved)"
              excerpt="Master breastfeeding in the first weeks. Expert tips for latch, engorgement, supply issues, and when to call lactation consultant."
              category="new-mom"
              author="Dr. Meera Kapoor"
              date="March 10, 2024"
              readTime="~7 minutes"
              slug="breastfeeding-guide"
              featured={false}
            />
            <ArticleCard
              title="Newborn Sleep Schedule: What's Normal & How to Help Baby Sleep"
              excerpt="Decode your newborn's sleep patterns. Learn circadian rhythms, safe sleep practices, and when to worry about unusual sleep."
              category="new-mom"
              author="Priya Sharma"
              date="February 28, 2024"
              readTime="~9 minutes"
              slug="newborn-sleep-schedule"
              featured={false}
            />
            <ArticleCard
              title="Physical Recovery After Delivery: Timeline & Self-Care (C-Section & Vaginal)"
              excerpt="Your postpartum body: what to expect, how to heal, when concerns happen. Specific recovery guides for C-section and vaginal delivery."
              category="new-mom"
              author="Dr. Meera Kapoor"
              date="March 5, 2024"
              readTime="~8 minutes"
              slug="postpartum-recovery"
              featured={false}
            />
          </div>
        </section>
      </section>
    </main>
  );
}
```

---

### Step 4: Customize Sections

Replace placeholder sections with your content:

1. **Hero Section** — Opening paragraph (50–100 words)
2. **Body Sections** — 3–5 main sections with H2 headings
3. **Callout Boxes** — Use Tip/Warning/Checklist/Download types as needed
4. **Table** — Optional tables for comparisons (use HTML table)
5. **Related Articles** — Link 3 relevant articles

---

### Step 5: SEO Optimization

Before publishing, verify:

```
Title: Includes primary keyword, < 60 chars ✓
Meta Description: Benefit-driven, 150–160 chars ✓
First 100 words: Include primary keyword naturally ✓
Internal Links: 2–3 links to other articles ✓
Headings: One H1, proper hierarchy (no skips) ✓
Alt Text: All images have descriptions ✓
Read Time: Accurate estimate (200 words = 1 minute) ✓
```

---

### Step 6: Test Locally

```bash
cd /Users/bipin/momhood
npm run dev
```

Visit: `http://localhost:3000/blog/[your-article-slug]`

Verify:
- [ ] No errors in console
- [ ] Text renders correctly
- [ ] Images/SVG display
- [ ] Links work
- [ ] Mobile layout responsive
- [ ] Table of contents scrolls to sections

---

### Step 7: Publish

```bash
git add app/blog/[your-article-slug]/
git commit -m "feat: add article 'Article Title'"
git push origin main
```

Auto-deployment to Vercel/Netlify happens automatically.

---

## Article Maintenance

### Update Old Articles

1. **When to Update:**
   - Information becomes outdated (medical guidelines change)
   - New feedback/questions emerge
   - More recent studies available
   - Every 6–12 months for evergreen content

2. **How to Update:**
   - Edit `app/blog/[slug]/page.tsx`
   - Update `dateModified` in metadata
   - Add "**Updated: [Date]**" note at top of article
   - Test locally before publishing

3. **Track Updates:**
   - Keep changelog in README.md
   - Note what changed and why
   - Update search console if major SEO changes

```tsx
// Update metadata dateModified:
dateModified: '2024-03-20' // New date
```

---

## Category Pages

### When to Add New Category

Current categories:
- Pregnancy
- New Mom
- Toddler
- Working Mom
- Self-Care (mentioned, not created yet)

To add new category (e.g., "Self-Care"):

1. **Create file:** `app/category/self-care/page.tsx`
2. **Use template** from existing category page
3. **Update color** in tailwind.config.ts
4. **Add to CategoryBadge** component mapping
5. **Update Header** navigation

---

## Analytics Tracking

### What to Track

Add Google Analytics events to monitor:
- Article reads (scroll depth)
- Newsletter signups
- Related article clicks
- Time on page

### Example (Future Implementation):

```tsx
const handleNewsletterSignup = () => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag.event('newsletter_signup', {
      article_title: 'First 48 Hours',
      category: 'new-mom'
    });
  }
};
```

---

## Content Calendar Template

| Week | Article Title | Category | Author | Target Publish | Status |
|------|---------------|----------|--------|-----------------|--------|
| Week 1 | "Pumping at Work Guide" | Working Mom | Priya | March 22 | ✍️ Draft |
| Week 2 | "Packing the Hospital Bag" | Pregnancy | Dr. Meera | March 29 | 📝 Writing |
| Week 3 | "Managing Toddler Tantrums" | Toddler | Anjali | April 5 | 🔍 Review |
| Week 4 | "Postpartum Anxiety: Signs & Help" | New Mom | Dr. Meera | April 12 | ⏳ Scheduled |

---

## Checklist: Before Publishing

- [ ] Title finalized & SEO-optimized
- [ ] Article text proofread (no typos, grammar checked)
- [ ] All links tested (internal & external)
- [ ] Callout boxes styled correctly
- [ ] Related articles linked
- [ ] Author bio accurate
- [ ] Medical disclaimers included
- [ ] Read time estimate accurate
- [ ] Meta description compelling
- [ ] Tested locally on mobile & desktop
- [ ] No console errors
- [ ] Breadcrumb working
- [ ] Table of Contents generates correctly
- [ ] Social share buttons functional

---

## Editorial Standards

All articles must follow Momhood's editorial standards:

1. **Expert-Backed** — Quote real doctors/experts; cite research
2. **Research-Backed** — Link to studies, guidelines (AAP, WHO, Indian medical boards)
3. **Culturally Relevant** — Reflect Indian context (insurance, family dynamics, availability)
4. **Inclusive** — Consider working moms, single moms, adoptive parents, different cultures
5. **Updated Regularly** — Review every 6–12 months, update when guidelines change

---

## Common Content Issues & Fixes

| Issue | Solution |
|-------|----------|
| "Article won't render" | Check syntax in TSX, inspect console for error |
| "Images not showing" | Verify SVG path, check alt text |
| "Links broken" | Test URL path in browser, ensure slug matches directory name |
| "Table of Contents not scrolling" | Verify H2 IDs match href anchors (e.g., `id="section1"`) |
| "Mobile layout broken" | Add `md:` Tailwind prefix to desktop-only styles |
| "Metadata not showing on social" | Use Meta Sharing Debugger (FB, Twitter) to refresh cache |

---

## Future Enhancements

**MDX Integration** — Currently articles are TSX. Future: migrate to MDX for easier writing.

```bash
npm install @next/mdx
# Then write articles as .mdx files with frontmatter
```

**Content Database** — Future: migrate to CMS (Contentful, Sanity, Ghost) for non-developers to manage content.

**Author Profiles** — Expand author section with bio links, social profiles.

**Comments Section** — Add reader feedback (moderated).

---

**Last Updated:** March 2024  
**Maintained By:** Engineering Team

