# Momhood — Indian Parenting Blog

A production-ready Next.js 14 website for Momhood, an expert-backed parenting blog serving Indian women across all stages of motherhood.

**Live:** https://momhood.in  
**Domain:** momhood.in  
**Tech Stack:** Next.js 14 (App Router), TypeScript, Tailwind CSS, MDX

---

## Project Overview

Momhood is a warm, empowering parenting resource for Indian women covering:
- Pregnancy (all trimesters)
- Newborn care (0–12 months)
- Toddler years (1–4 years)
- Working mom life
- Self-care & wellness

### Features

✓ **SEO-Optimized** – Full meta tags, Open Graph, JSON-LD structured data on every page  
✓ **Accessibility** – WCAG 2.1 Level AA compliant, keyboard navigation  
✓ **Mobile-First** – Responsive design for 375px–1920px screens  
✓ **Performance** – Image optimization, lazy loading, fast page loads  
✓ **Compliance** – PDPA/GDPR-compliant consent, medical disclaimers  
✓ **Content Management** – MDX support for blog articles  
✓ **Newsletter** – Email signup integration (placeholder)  
✓ **Design System** – Custom Tailwind theme with Indian color palette  

---

## Project Structure

```
momhood/
├── app/                          # Next.js 14 App Router
│   ├── layout.tsx               # Root layout with header/footer
│   ├── page.tsx                 # Home page
│   ├── blog/
│   │   ├── page.tsx            # Blog listing
│   │   └── [slug]/page.tsx      # Single article
│   ├── category/
│   │   ├── pregnancy/           # Pregnancy category
│   │   ├── new-mom/
│   │   ├── toddler/
│   │   └── working-mom/
│   ├── resources/page.tsx        # Free downloads
│   ├── about/page.tsx
│   ├── contact/page.tsx
│   ├── privacy-policy/page.tsx
│   ├── terms/page.tsx
│   └── not-found.tsx
│
├── components/                   # Reusable React components
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── ArticleCard.tsx
│   ├── CategoryBadge.tsx
│   ├── Callout.tsx
│   ├── CookieConsent.tsx
│   ├── NewsletterSignup.tsx
│   └── TopicHub.tsx
│
├── content/
│   └── articles/                # MDX article files (optional)
│
├── lib/
│   └── utils.ts                 # Utility functions
│
├── styles/
│   └── globals.css              # Global styles & Tailwind directives
│
├── public/
│   └── robots.txt               # SEO robots configuration
│
├── package.json                 # Dependencies
├── tsconfig.json                # TypeScript config
├── next.config.js               # Next.js configuration
├── tailwind.config.ts           # Tailwind CSS theme
├── postcss.config.js            # PostCSS plugins
├── .env.example                 # Environment variables template
└── README.md                    # This file
```

---

## Getting Started

### Prerequisites

- **Node.js** 18+ (with npm or yarn)
- **Git** for version control

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd momhood
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your configuration
   ```

4. **Run development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Development

### Scripts

```bash
# Development server (hot reload)
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint

# Generate sitemap (after build)
npm run generate-sitemap
```

### Adding New Content

#### Create a Blog Article via MDX (Optional)

1. Create a new file in `content/articles/`:
   ```
   content/articles/my-article.mdx
   ```

2. Add frontmatter and content:
   ```mdx
   ---
   title: "Article Title"
   excerpt: "Short description"
   author: "Author Name"
   category: "pregnancy"
   publishedDate: "2024-03-20"
   readTime: 8
   ---

   # Article content here...
   ```

#### Create a New Page

1. Create a folder and `page.tsx` file in `app/`:
   ```
   app/my-page/page.tsx
   ```

2. Export metadata and default component:
   ```tsx
   import type { Metadata } from 'next';

   export const metadata: Metadata = {
     title: 'My Page — Momhood',
     description: 'Page description',
   };

   export default function MyPage() {
     return <main>Page content</main>;
   }
   ```

---

## Design System

### Colors

```css
--primary: #C0533A (Deep Terracotta)
--primary-light: #E8735A (Warm Coral)
--secondary: #F4A261 (Soft Amber)
--accent: #2A7D6F (Deep Teal - trust, calm)
--accent-light: #4FBFAC (Mint Teal)
--bg: #FFF9F6 (Warm Off-White)
--bg-soft: #FFF1EB (Section Backgrounds)
--text-dark: #2D2018 (Warm Near-Black)
--text-mid: #5C4033 (Body Copy)
--text-muted: #917C72 (Captions, Metadata)
```

### Typography

- **Headings:** Playfair Display (serif) – editorial, warm, feminine
- **Body:** DM Sans (sans-serif) – friendly, highly readable
- **Mono:** DM Mono (monospace) – for code snippets

### Components Available

- `ArticleCard` – Reusable blog card component
- `CategoryBadge` – Category/tag component
- `Callout` – Tip/warning/checklist boxes
- `NewsletterSignup` – Email subscription section
- `TopicHub` – Topic navigation chips
- `CookieConsent` – GDPR/PDPA consent banner

---

## SEO

Every page includes:

- ✓ Unique `<title>` tag (max 60 chars)
- ✓ Meta description (max 155 chars)
- ✓ Canonical URL
- ✓ Open Graph tags (og:title, og:description, og:image, og:url)
- ✓ Twitter Card metadata
- ✓ robots meta
- ✓ JSON-LD structured data (Organization, Article, BreadcrumbList)
- ✓ Semantic HTML (`<header>`, `<nav>`, `<main>`, `<article>`, `<footer>`)
- ✓ One `<h1>` per page
- ✓ Alt text on all images

### Target Keywords

**Primary:**
- "parenting tips India"
- "new mom advice India"
- "pregnancy guide India"
- "working mom tips India"

**Secondary:**
- "baby care tips"
- "toddler development India"
- "Indian mom blog"
- "postpartum recovery India"
- "breastfeeding tips India"

---

## Performance & Accessibility

### Performance

- Image optimization with `next/image`
- Font optimization with `next/font`
- Tailwind CSS purging (production build only)
- Deferred JavaScript loading
- Lazy-loaded images

### Accessibility

- WCAG 2.1 Level AA compliant
- Color contrast ratios: 4.5:1 for body text, 3:1 for large text
- Focus-visible styles on all interactive elements
- Skip-to-content link
- Keyboard navigation (no traps)
- ARIA labels on icon-only buttons
- Form labels with `<label>` elements

---

## Deployment

### Vercel (Recommended)

1. Push code to GitHub/GitLab
2. Connect your repository to Vercel
3. Vercel automatically detects Next.js and configures build settings
4. Set environment variables in Vercel dashboard
5. Deploy with `vercel deploy`

### Netlify

1. Connect repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `.next/out` (after exporting)
4. Configure environment variables
5. Deploy

### Self-Hosted (Docker)

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY .next ./. next
EXPOSE 3000
CMD ["npm", "start"]
```

```bash
docker build -t momhood .
docker run -e NEXT_PUBLIC_SITE_URL=https://momhood.in -p 3000:3000 momhood
```

---

## Environment Variables

Copy `.env.example` to `.env.local` and fill in:

```
NEXT_PUBLIC_SITE_URL=https://momhood.in
NEXT_PUBLIC_SITE_NAME=Momhood
CONTACT_EMAIL=hello@momhood.in
NEWSLETTER_API_KEY=<your_newsletter_service_key>
NEXT_PUBLIC_INSTAGRAM_URL=https://instagram.com/momhoodin
NEXT_PUBLIC_PINTEREST_URL=https://pinterest.com/momhoodin
NEXT_PUBLIC_YOUTUBE_URL=https://youtube.com/@momhoodin
```

---

## Compliance & Legal

### Medical Disclaimer

Appears on:
- Every page footer
- Every health-related article
- Privacy Policy
- Terms of Use

**Text:**
> "The information on momhood.in is for general informational and educational purposes only. It does not constitute medical advice. Always consult a qualified doctor or healthcare professional before making health decisions for yourself or your child."

### Cookie Consent

- Non-intrusive bottom bar
- Required before analytics load
- Stored in `localStorage`
- Links to Privacy Policy

### Privacy Policy

Covers:
- What data is collected (email, contact form)
- How it's stored (encrypted servers)
- Third-party services (newsletter provider, Google Fonts)
- User rights under Indian IT Act 2000 + proposed PDPB

---

## Content Guidelines

### Article Best Practices

1. **Original Content:** All articles are custom-written for Indian mothers
2. **No Lorem Ipsum:** Every word serves a purpose
3. **Fact-Checked:** Health articles reviewed by healthcare professionals
4. **Indexed Headings:** H2–H4 for content hierarchy
5. **Images:** CSS gradients + SVG patterns (no hotlinked photos)
6. **Internal Links:** 2–3 related articles per post

### Image Handling

- **All images:** CSS gradients with SVG patterns
- **Placeholders:** Use CSS background-color + centered text
- **No:** Hotlinked photos, Font Awesome, Bootstrap icons
- **Yes:** Inline SVG icons, Google Fonts only

---

## Support & Maintenance

### Common Issues

**"Module not found" error**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

**Build fails on Vercel**
- Ensure `next.config.js` exports correctly
- Check environment variables are set
- Review build logs in Vercel dashboard

**Fonts not loading**
- Verify Google Fonts URL in `styles/globals.css`
- Check `tailwind.config.ts` fontFamily settings
- Clear browser cache

---

## Contributing

1. Create a branch: `git checkout -b feature/my-feature`
2. Commit changes: `git commit -am 'Add feature'`
3. Push branch: `git push origin feature/my-feature`
4. Submit a pull request

---

## License

All content on Momhood is proprietary. Code is provided as-is for deployment.

---

## Contact

**Email:** hello@momhood.in  
**Privacy Questions:** privacy@momhood.in  
**Guest Post Pitches:** hello@momhood.in

---

**Last Updated:** March 2024
