# Momhood SEO Optimization Guide

A comprehensive guide to SEO best practices implemented in this project and how to maintain them.

---

## On-Page SEO — Implemented & Verified

### 1. Title Tags

**Format:** `[Page Name] — Momhood | [Keyword]`  
**Length:** Max 60 characters  
**Target Keywords:** Naturally incorporated

**Examples:**

```
Home:  "Momhood — Every Mom Deserves a Village | Parenting Tips India"
Blog:  "All Articles — Momhood | Parenting Tips"
Article: "Third Trimester Checklist — Momhood | Pregnancy Guide"
```

**Action:** Verify each page's title in `<head>` (DevTools) matches the description.

---

### 2. Meta Descriptions

**Length:** 150–160 characters (includes space for ellipsis)  
**Focus:** Benefit-driven, no keyword stuffing, compelling CTA  
**What Not to Do:** "About our website...", generic descriptions

**Examples:**

```
Home: "Expert-backed parenting advice for every stage of motherhood. From pregnancy to working mom life. Join 10,000+ Indian moms on Momhood."

Article: "Learn how to prepare for the third trimester of pregnancy. Hospital selection, birth preferences, what to pack—complete checklist for Indian moms."
```

**Action:** Test with Google Search Console Preview.

---

### 3. Semantic HTML

**Implemented:**
- `<header>` around navigation
- `<nav>` for navigation links
- `<main id="main-content">` wraps page content
- `<article>` for blog post content
- `<section>` for content sections
- `<aside>` for sidebars
- `<footer>` for footer content

**Not Using:**
- ~~`<div>` for page structure~~ (except when necessary)
- ~~Nested sections~~ (max 2 levels)

**Check:** Validate HTML: `https://validator.w3.org`

---

### 4. Heading Hierarchy

**Rules:**
- **One `<h1>` per page** (page main title)
- `<h2>` for major sections
- `<h3>` for subsections
- `<h4>` for sub-subsections
- No skipping levels (e.g., H1 → H3 is wrong)

**Example (Article):**
```
<h1> Article title
  <h2> First major section
    <h3> Subsection
    <h3> Subsection
  <h2> Second major section
    <h3> Subsection
```

**Action:** Review heading structure in DevTools → Inspector.

---

### 5. Image Alt Text

**Rule:** Descriptive, keyword-relevant, <125 characters  
**Format:** `<img alt="description" src="..." />`

**Good Examples:**
- `alt="Mother holding newborn baby, postpartum recovery"`
- `alt="Indian pregnant woman in third trimester sitting with birth plan"`

**Bad Examples:**
- ~~`alt="image"`~~
- ~~`alt="photo"`~~
- ~~`alt=""` (empty)~~

**Implementation:** All SVG illustrations have descriptive alt text.

---

### 6. Internal Linking

**Best Practices:**
- Each article links to 2–3 related articles
- Links use descriptive anchor text (not "click here")
- Links open in same tab (exception: external = `target="_blank"`)

**Example:**
```html
<!-- Good -->
<a href="/blog/iron-rich-foods">Iron-rich foods for pregnancy</a>

<!-- Bad -->
<a href="/blog/iron-rich-foods">Read more</a>
```

**Action:** Map out linking strategy before creating articles.

---

### 7. Keyword Strategy

**Primary Keywords:**
- "parenting tips India"
- "new mom advice India"
- "pregnancy guide India"
- "working mom tips India"

**Secondary Keywords:**
- "baby care tips"
- "toddler development India"
- "Indian mom blog"
- "postpartum recovery India"
- "breastfeeding tips India"

**Where to Use:**
- Page title (primary keyword)
- First 100 words of content
- Subheadings (H2/H3)
- Meta description (naturally)
- Internal link anchor text

**What Not to Do:**
- ~~Keyword stuffing~~ (overusing keywords)
- ~~Unnatural phrasing~~ (writing for robots)
- ~~Hidden keywords~~ (white text on white background)

---

## Technical SEO — Implemented

### 1. Canonical URLs

**Every page includes:**
```html
<link rel="canonical" href="https://momhood.in/[path]" />
```

**Why:** Prevents duplicate content issues.

**Action:** Verify in page source (DevTools → Head).

---

### 2. Responsive Design

**Implemented:**
- Mobile-first CSS
- Tested on 375px, 768px, 1280px viewports
- `<meta name="viewport" content="width=device-width, initial-scale=1">`

**Action:** Test with Google Mobile-Friendly Test: `https://search.google.com/test/mobile-friendly`

---

### 3. Page Speed

**Optimization:**
- Image lazy loading
- Font optimization (`next/font`)
- Minified CSS (Tailwind production mode)
- Deferred JavaScript

**Target:** Lighthouse score >90 for Core Web Vitals  
**Tool:** Google PageSpeed Insights → `https://pagespeed.web.dev`

**Action:** Monitor monthly. Alert if score drops <80.

---

### 4. Core Web Vitals

**What They Measure:**

| Metric | Target | What It Means |
|--------|--------|---------------|
| **LCP** | <2.5s | Largest Contentful Paint (visual stability) |
| **FID** | <100ms | First Input Delay (responsiveness) |
| **CLS** | <0.1 | Cumulative Layout Shift (no jank) |

**How to Improve:**
- Avoid layout shifts by setting explicit width/height on images
- Defer non-critical JavaScript
- Optimize images with WebP/AVIF

---

### 5. XML Sitemap

**Located:** `https://momhood.in/sitemap.xml`  
**Updated:** On every build (via next-sitemap package)  
**Includes:** All 13 pages + priority levels

**Action:** Register in Google Search Console.

---

### 6. robots.txt

**Located:** `https://momhood.in/robots.txt`  
**Content:**
```
User-agent: *
Allow: /
Disallow: /admin
Disallow: /api
Sitemap: https://momhood.in/sitemap.xml
```

**Action:** Verify by visiting `/robots.txt` in browser.

---

### 7. SSL Certificate

**Status:** ✅ Auto-enabled on Vercel/Netlify  
**Verify:** Browser shows 🔒 (lock icon) next to URL

---

## Structured Data (Schema.org)

### JSON-LD Implementation

**Home Page — Organization Schema**
```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Momhood",
  "url": "https://momhood.in",
  "logo": "https://momhood.in/logo.svg",
  "sameAs": ["https://instagram.com/momhoodin", "https://pinterest.com/momhoodin"],
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "Customer Support",
    "email": "hello@momhood.in"
  }
}
```

**Article Pages — Article Schema**
```json
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Article Title",
  "author": {
    "@type": "Person",
    "name": "Author Name"
  },
  "datePublished": "2024-03-15",
  "dateModified": "2024-03-15",
  "publisher": {
    "@type": "Organization",
    "name": "Momhood",
    "logo": "https://momhood.in/logo.svg"
  },
  "image": "https://momhood.in/og/article.png",
  "url": "https://momhood.in/blog/article-slug"
}
```

**Breadcrumb Schema** — All category & article pages
```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://momhood.in"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Pregnancy",
      "item": "https://momhood.in/category/pregnancy"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "Article Title",
      "item": "https://momhood.in/blog/article-slug"
    }
  ]
}
```

**Verification:** Use Google Structured Data Testing Tool → `https://schema.org/validators`

---

## Open Graph Tags

**Used for:** Social media sharing (Facebook, LinkedIn, WhatsApp)

**Example:**
```html
<meta property="og:title" content="Article Title" />
<meta property="og:description" content="Short description" />
<meta property="og:image" content="https://momhood.in/og/article.png" />
<meta property="og:url" content="https://momhood.in/blog/article-slug" />
<meta property="og:type" content="article" />
<meta property="og:locale" content="en_IN" />
```

**Verification:** Use Meta Sharing Debugger → `https://developers.facebook.com/tools/debug/sharing`

---

## Twitter Cards

**Used for:** Twitter/X sharing

**Example:**
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Article Title" />
<meta name="twitter:description" content="Short description" />
<meta name="twitter:image" content="https://momhood.in/og/article.png" />
```

**Verification:** Use Twitter Card Validator → `https://cards-dev.twitter.com/validator`

---

## SEO Tools & Monitoring

### Must-Use Tools

1. **Google Search Console**
   - Monitor search performance
   - Submit sitemaps
   - Check indexation
   - Fix crawl errors

2. **Google Analytics**
   - Track traffic sources
   - Monitor bounce rate
   - Identify top pages
   - Setup goals (newsletter, contact form)

3. **Google PageSpeed Insights**
   - Monitor Core Web Vitals
   - Identify performance issues
   - Get actionable recommendations

4. **Google Lighthouse (in DevTools)**
   - Run locally on all pages
   - Target score >90

### Optional Tools

- **SEMrush** – Competitor analysis, keyword research
- **Ahrefs** – Backlink analysis, site audit
- **Moz** – Rankings tracking, site health
- **Ubersuggest** – Keyword suggestions

---

## Content SEO Best Practices

### When Writing Articles

1. **Target One Primary Keyword**
   - Use in title
   - Use in first 100 words
   - Use in H2/H3 subheadings
   - Use 3–5 times naturally in article

2. **Use Related Keywords**
   - Variations: "pregnancy tips", "tips for pregnancy", "pregnancy advice"
   - Synonyms: "postpartum", "postnatal", "after birth"

3. **Structure for Readability**
   - Short paragraphs (2–3 sentences)
   - Subheadings every 300 words
   - Bullet lists for key points
   - Callout boxes for important info

4. **Link Appropriately**
   - Link to 2–3 related articles within content
   - Link to relevant resources page
   - Use descriptive anchor text
   - Don't over-link (every 100 words max)

5. **Optimize Images**
   - Use descriptive filenames: `pregnant-woman-third-trimester.png`
   - Add detailed alt text
   - Compress before uploading
   - Use WebP format where possible

### Article Meta Template

```tsx
export const metadata: Metadata = {
  title: '[Article Title] — Momhood | [Primary Keyword]',
  description: '[Benefit-driven summary, 150–160 chars, includes keyword]',
  keywords: ['keyword1', 'keyword2', 'keyword3'],
  openGraph: {
    title: '[Article Title]',
    description: '[Summary]',
    url: 'https://momhood.in/blog/[slug]',
    type: 'article',
    authors: ['[Author Name]'],
    publishedTime: '[YYYY-MM-DD]',
    tags: ['Pregnancy', 'New Mom', 'Toddler', 'Working Mom'],
  },
  twitter: {
    card: 'summary_large_image',
    title: '[Article Title]',
    description: '[Summary]',
    images: ['https://momhood.in/og/[slug].png'],
  },
};
```

---

## Link Building Strategy

### Internal Linking

- Ensure every article links back to home page (via logo)
- Link related articles within content
- Create pillar pages (broad topics) linking to cluster content
- Example: "Pregnancy" pillar → "First Trimester", "Second Trimester", "Third Trimester" clusters

### External Linking

1. **Backlink Opportunities**
   - Guest posts on parenting blogs
   - Interviews with pediatricians
   - Collaborations with mom influencers
   - HARO (Help A Reporter Out) responses

2. **Directory Submissions**
   - Indian business directories
   - Parenting resource directories
   - Mom blog aggregators

3. **Social Media Amplification**
   - Share articles on Instagram, Pinterest, YouTube
   - Use relevant hashtags
   - Encourage sharing

---

## Monthly SEO Checklist

- [ ] Google PageSpeed Insights (target >90)
- [ ] Search Console: check for crawl errors
- [ ] Check Google Analytics: top pages, bounce rate
- [ ] Review Core Web Vitals
- [ ] Monitor keyword rankings (use SEMrush/Ahrefs)
- [ ] Check for new backlinks (Ahrefs/Moz)
- [ ] Review 404 errors
- [ ] Update old articles with new information
- [ ] Publish 1–2 new articles

---

## SEO Metrics to Track

| Metric | Target | Tool |
|--------|--------|------|
| Organic traffic | Steady growth | Google Analytics |
| Avg. session duration | >2 minutes | Google Analytics |
| Pages per session | >1.5 | Google Analytics |
| Bounce rate | <50% | Google Analytics |
| Core Web Vitals | All green | PageSpeed Insights |
| Keyword rankings | Consistent/improving | SEMrush/Ahrefs |
| Indexed pages | All 13 pages | Google Search Console |
| Crawl errors | 0 | Google Search Console |

---

## Common SEO Mistakes to Avoid

❌ **Don't:**
- Stuff keywords (unnatural writing)
- Hide keywords (white text, tiny font)
- Create duplicate content (same article on multiple URLs)
- Use auto-generated content
- Have broken internal links
- Ignore mobile optimization
- Forget to add alt text to images
- Create very short content (<300 words)
- Neglect page speed
- Copy competitor content

✅ **Do:**
- Write for humans first, SEO second
- Use keywords naturally
- Create original, valuable content
- Optimize for mobile
- Link internally (2–3 articles per page)
- Monitor performance regularly
- Update old content periodically
- Make content shareable on social
- Focus on user experience
- Test, measure, improve

---

## SEO Resources

- **Official Guides:**
  - Google Search Central: `https://developers.google.com/search`
  - Google SEO Starter Guide: PDF available
  - Schema.org: `https://schema.org`

- **Keyword Research:**
  - Google Keyword Planner (free)
  - Google Trends
  - SEMrush free version
  - Ubersuggest

- **Tools:**
  - Google Search Console (free)
  - Google Analytics 4 (free)
  - Google PageSpeed Insights (free)
  - Lighthouse (free, in DevTools)

---

## Quarterly SEO Review

**Review every 3 months:**

1. **Traffic Analysis**
   - Traffic sources: organic, direct, referral, social
   - Top pages
   - User behavior (time on page, bounce rate)

2. **Keyword Performance**
   - Track rankings for target keywords
   - Identify new ranking opportunities
   - Monitor competitor rankings

3. **Technical Health**
   - Crawl errors in Search Console
   - Core Web Vitals performance
   - Mobile usability issues
   - Broken links

4. **Content Gaps**
   - Which articles have highest traffic?
   - Which pages need improvement?
   - What topics are trending?

5. **Backlink Profile**
   - New backlinks acquired
   - High-quality vs. low-quality links
   - Competitor backlink analysis

---

## Emergency SEO Checklist

**If traffic drops suddenly:**

1. Check Google Search Console for crawl errors
2. Verify all pages indexed: `site:momhood.in` in Google
3. Check Core Web Vitals in PageSpeed Insights
4. Verify robots.txt and sitemap.xml are accessible
5. Check for manual actions in Search Console
6. Review recent changes (code deployments, content changes)
7. Monitor Google Search Console notifications
8. Test site functionality (forms, links, pages)

---

**Last Updated:** March 2024  
**Next Review:** June 2024

