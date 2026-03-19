# Momhood Quick Reference Guide

Fast lookup for common tasks, folder structure, commands, and troubleshooting.

---

## 🚀 Getting Started (First Time)

```bash
# 1. Clone repository
git clone [your-repo-url]
cd /Users/bipin/momhood

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Open in browser
open http://localhost:3000
```

---

## 📁 Project Structure

```
momhood/
├── app/                          # Next.js app routes
│   ├── layout.tsx               # Root layout (header, footer, metadata)
│   ├── page.tsx                 # Home page
│   ├── blog/
│   │   ├── page.tsx             # Blog listing
│   │   └── [slug]/page.tsx      # Individual article (template)
│   ├── category/
│   │   ├── pregnancy/page.tsx
│   │   ├── new-mom/page.tsx
│   │   ├── toddler/page.tsx
│   │   └── working-mom/page.tsx
│   ├── resources/page.tsx
│   ├── about/page.tsx
│   ├── contact/page.tsx
│   ├── privacy-policy/page.tsx
│   ├── terms/page.tsx
│   └── not-found.tsx
├── components/                   # Reusable React components
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── ArticleCard.tsx
│   ├── CategoryBadge.tsx
│   ├── Callout.tsx
│   ├── CookieConsent.tsx
│   ├── NewsletterSignup.tsx
│   └── TopicHub.tsx
├── lib/
│   └── utils.ts                 # Utility functions
├── public/
│   ├── robots.txt
│   └── sitemap.xml
├── styles/
│   └── globals.css
├── tailwind.config.ts           # Tailwind theme customization
├── next.config.js               # Next.js configuration
├── tsconfig.json                # TypeScript config
├── package.json
├── README.md                    # Full documentation
├── DEPLOYMENT_CHECKLIST.md      # Deployment guide
├── DELIVERABLES.md              # Deliverables checklist
├── SEO_OPTIMIZATION_GUIDE.md    # SEO best practices
└── CONTENT_MANAGEMENT_GUIDE.md  # Content creation guide
```

---

## ⚡ Common Commands

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start development server (localhost:3000) |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run type-check` | Run TypeScript type checking |
| `npm run generate-sitemap` | Generate sitemap.xml |

---

## 🎨 Design System Quick Reference

### Colors

| Usage | Color Code | Tailwind Class |
|-------|-----------|-----------------|
| Primary (Brand) | #C0533A | `text-primary`, `bg-primary` |
| Primary Light | #E8735A | `text-primary-light`, `bg-primary-light` |
| Secondary | #F4A261 | `text-secondary`, `bg-secondary` |
| Accent (Teal) | #2A7D6F | `text-accent`, `bg-accent` |
| Pregnancy Badge | #F9E4CC | `badge-pregnancy` |
| New Mom Badge | #FCDCE0 | `badge-new-mom` |
| Toddler Badge | #D4EDDA | `badge-toddler` |
| Working Mom Badge | #D9E8FA | `badge-working-mom` |

### Typography Sizes

| Element | Size | Class |
|---------|------|-------|
| Display Heading | 56px | `text-display` |
| H1 | 40px | `text-4xl md:text-5xl` |
| H2 | 32px | `text-3xl` |
| H3 | 26px | `text-2xl` |
| H4 | 22px | `text-xl` |
| Body | 17px | `text-body` |
| Caption | 13px | `text-caption` |
| Label | 12px | `text-label` |

### Spacing (8px base grid)

```
px-4 = 16px (padding horizontal)
px-6 = 24px (padding horizontal)
py-8 = 32px (padding vertical)
gap-4 = 16px (gap between items)
mb-6 = 24px (margin bottom)
```

### Border Radius

| Use Case | Radius | Class |
|----------|--------|-------|
| Buttons | 10px | `rounded` |
| Badges | 8px | `rounded-badge` |
| Cards | 16px | `rounded-card` |
| Blob shapes | 24px | `rounded-blob` |

---

## 📝 Creating a New Article

```bash
# 1. Create directory
mkdir -p app/blog/my-article-slug

# 2. Create file
touch app/blog/my-article-slug/page.tsx

# 3. Copy template from CONTENT_MANAGEMENT_GUIDE.md

# 4. Customize:
# - Title & meta description
# - Category (pregnancy, new-mom, toddler, working-mom)
# - Author & date
# - Sections (h2, h3, content)
# - Callout boxes (use <Callout /> component)
# - Related articles

# 5. Test locally
npm run dev
# Visit: http://localhost:3000/blog/my-article-slug

# 6. Commit & push
git add app/blog/my-article-slug/
git commit -m "feat: add article 'Article Title'"
git push origin main
```

---

## 🧩 Component Quick Reference

### ArticleCard

```tsx
<ArticleCard
  title="Article Title"
  excerpt="Brief 2-3 sentence summary"
  category="pregnancy" // or new-mom, toddler, working-mom
  author="Author Name"
  date="March 15, 2024"
  readTime="~8 minutes"
  slug="article-slug"
  featured={false} // true for home page cards
/>
```

### CategoryBadge

```tsx
<CategoryBadge category="new-mom" /> // Shows colored badge with label
```

### Callout Box

```tsx
<Callout
  type="tip" // or warning, checklist, download
  title="💡 Pro Tip"
  content="Your content here. Can include HTML."
/>
```

### NewsletterSignup

```tsx
<NewsletterSignup /> // Renders email form with submit button
```

---

## 🔗 Important URLs

| Page | URL | File |
|------|-----|------|
| Home | / | app/page.tsx |
| Blog Listing | /blog | app/blog/page.tsx |
| Sample Article | /blog/third-trimester-checklist | app/blog/third-trimester-checklist/page.tsx |
| Category: Pregnancy | /category/pregnancy | app/category/pregnancy/page.tsx |
| Resources | /resources | app/resources/page.tsx |
| About | /about | app/about/page.tsx |
| Contact | /contact | app/contact/page.tsx |
| Privacy | /privacy-policy | app/privacy-policy/page.tsx |
| Terms | /terms | app/terms/page.tsx |
| 404 | /* | app/not-found.tsx |

---

## 🔍 SEO Essentials

| Element | Rule | Example |
|---------|------|---------|
| Title Tag | <60 chars, include keyword | "First 48 Hours With Newborn — Momhood" |
| Meta Description | 150–160 chars, benefit-driven | "Essential tips for first days with newborn..." |
| H1 | One per page | Page's main title |
| H2/H3 | Proper hierarchy, no skips | Major sections, then subsections |
| Alt Text | Descriptive, <125 chars | "Mother holding newborn baby" |
| Internal Links | 2–3 per article, descriptive text | "Read more about [topic]" ✓ Not "click here" |
| Keywords | Natural usage, no stuffing | Use primary keyword 3–5× naturally |
| Canonical | Present on all pages | `<link rel="canonical" href="https://..." />` |

---

## 🚨 Troubleshooting

### Issue: "npm run dev" fails

**Solution:**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Issue: Page shows "404 — File not found"

**Check:**
- File path matches URL slug exactly
- File is in correct directory: `app/blog/[slug]/page.tsx`
- TypeScript syntax is valid (no red squiggles)
- Restart dev server: `Ctrl+C`, then `npm run dev`

### Issue: Styles not applying

**Check:**
- Tailwind class name spelled correctly (case-sensitive)
- Class exists in `tailwind.config.ts`
- No typos: `text-primary` not `text-primay`
- Run `npm run dev` (rebuilds Tailwind CSS)

### Issue: Images not displaying

**Check:**
- SVG path correct in component
- Alt text present
- No console errors (DevTools → Console)
- Image file exists in public folder

### Issue: Mobile layout broken

**Solution:**
- Use Tailwind responsive classes: `md:`, `lg:`
- Test in DevTools → Toggle device toolbar (Cmd+Shift+M)
- Verify breakpoints: mobile (375px), tablet (768px), desktop (1280px)

### Issue: Form not submitting

**Check:**
- Are environment variables set? (See `.env.example`)
- Is API endpoint configured in `lib/utils.ts`?
- Check browser console for error messages
- Test in production or with API mocked

---

## 📱 Mobile-First Development

**Tailwind Responsive Classes:**

```tsx
// Default = mobile (smallest screen)
<div className="text-sm"> {/* Mobile */}

// md: = 768px+
<div className="text-sm md:text-base"> {/* tablet+ */}

// lg: = 1280px+
<div className="text-sm md:text-base lg:text-lg"> {/* desktop+ */}
```

**Test Responsive:**
- DevTools: Cmd+Shift+M (or Ctrl+Shift+M on Windows)
- Adjust viewport width: 375px, 768px, 1280px, 1920px

---

## 🔐 Security & Compliance Reminders

- ✅ **Medical Disclaimer:** Required on every page footer + prominent on health articles
- ✅ **Cookie Consent:** Shows on first visit, persists localStorage
- ✅ **Privacy Policy:** Reference Indian IT Act 2000, PDPB, GDPR
- ✅ **Terms of Use:** Liability limiting, Governing Law: India
- ✅ **No Stock Photos:** All images are original SVG or described content
- ✅ **No Copyrighted Content:** Write original advice, cite sources

---

## 📊 Analytics & Monitoring

**Track in Google Analytics:**

| Event | When to Track |
|-------|---------------|
| Page Views | Every page load (auto) |
| Scroll Depth | How far user scrolls article |
| Newsletter Signup | Form submission |
| External Link Clicks | Links to outside resources |
| 404 Errors | Pages not found |

**Monthly SEO Checklist:**
- [ ] Google PageSpeed Insights (target >90)
- [ ] Search Console: crawl errors, indexation
- [ ] Core Web Vitals performance
- [ ] Keyword rankings trending?
- [ ] New backlinks acquired?
- [ ] Organic traffic growing?

---

## 🚀 Deployment (Quick Version)

### Vercel (Recommended)

```bash
# 1. Push to GitHub
git push origin main

# 2. Go to vercel.com, connect repo

# 3. Set environment variables:
#    NEXT_PUBLIC_SITE_URL = https://momhood.in
#    NEWSLETTER_API_KEY = [your key]

# 4. Deploy button → Deploy
```

### Local Testing Before Deploy

```bash
npm run build
npm run start
# Visit http://localhost:3000
```

---

## 📚 Documentation Files

- **README.md** — Full project guide (setup, structure, deployment, troubleshooting)
- **DEPLOYMENT_CHECKLIST.md** — Step-by-step deployment to Vercel/Netlify/Docker
- **DELIVERABLES.md** — Checklist of all features implemented
- **SEO_OPTIMIZATION_GUIDE.md** — SEO best practices, monitoring, tools
- **CONTENT_MANAGEMENT_GUIDE.md** — Adding articles, maintaining content, editorial standards
- **QUICK_REFERENCE.md** — This file! Common tasks & commands

---

## 👥 Team Contacts

- **Engineering Support:** [Link to contact]
- **Content Questions:** [Link to contact]
- **Deployment Issues:** [Link to contact]

---

## 🎯 Key Metrics to Track

| Metric | Tool | Target |
|--------|------|--------|
| Page Speed | PageSpeed Insights | >90 score |
| Mobile Friendly | Mobile-Friendly Test | Pass ✓ |
| SEO Indexation | Search Console | All 13 pages indexed |
| Organic Traffic | Google Analytics | +10% month-over-month |
| User Engagement | Google Analytics | >2min avg session, <50% bounce |
| Core Web Vitals | PageSpeed Insights | All green (LCP <2.5s, FID <100ms, CLS <0.1) |

---

**Last Updated:** March 2024  
**Quick Questions?** Check the specific guide files above.

