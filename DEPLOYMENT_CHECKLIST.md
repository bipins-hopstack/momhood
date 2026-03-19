# Momhood Deployment Checklist

Use this checklist to successfully deploy Momhood to production.

---

## Pre-Deployment

### Code & Configuration

- [ ] All 13 pages created and tested locally
- [ ] No console errors or warnings in dev mode (`npm run dev`)
- [ ] TypeScript builds successfully (`npm run build`)
- [ ] SEO meta tags verified on all pages
- [ ] Favicon set in `public/` (optional but recommended)
- [ ] `.env.example` matches all required variables
- [ ] `.gitignore` configured correctly
- [ ] No sensitive data in code or git history

### Testing

- [ ] All links work (internal + external)
- [ ] Forms submit without errors (contact, newsletter signup)
- [ ] Images load correctly (CSS gradients + SVG patterns)
- [ ] Mobile navigation (hamburger menu) works
- [ ] Cookie consent banner appears on first visit
- [ ] Newsletter signup GDPR checkbox works
- [ ] Responsive design tested on 375px, 768px, 1280px
- [ ] Fonts load correctly (Playfair Display, DM Sans)
- [ ] Color contrast meets WCAG AA standards

### Content & Legal

- [ ] All article content is original (no Lorem Ipsum)
- [ ] Medical disclaimer appears on every page footer
- [ ] Privacy Policy reviewed for compliance
- [ ] Terms of Use reviewed for compliance
- [ ] Contact information verified (email correct)
- [ ] Social media links in footer are correct
- [ ] Newsletter service provider selected & API key obtained

---

## Deployment to Vercel (Recommended)

### 1. Prepare Repository

```bash
# Create git repository (if not already done)
git init
git add .
git commit -m "Initial Momhood website commit"

# Push to GitHub (required for Vercel)
git remote add origin <your-github-repo-url>
git branch -M main
git push -u origin main
```

### 2. Vercel Setup

- [ ] Create account on [vercel.com](https://vercel.com) (free tier available)
- [ ] Install Vercel CLI: `npm i -g vercel`
- [ ] Connect GitHub repository to Vercel
- [ ] Vercel auto-detects Next.js (should prompt for build settings)

### 3. Configure Environment Variables

In Vercel Dashboard → Settings → Environment Variables:

```
NEXT_PUBLIC_SITE_URL = https://momhood.in
NEXT_PUBLIC_SITE_NAME = Momhood
CONTACT_EMAIL = hello@momhood.in
NEWSLETTER_API_KEY = <your_key>
NEXT_PUBLIC_INSTAGRAM_URL = https://instagram.com/momhoodin
NEXT_PUBLIC_PINTEREST_URL = https://pinterest.com/momhoodin
NEXT_PUBLIC_YOUTUBE_URL = https://youtube.com/@momhoodin
```

### 4. Deploy

```bash
# Option A: Via CLI
vercel --prod

# Option B: Via Git (automatic on push to main)
git push origin main
```

- [ ] Deployment completes without errors
- [ ] Build logs show no critical warnings
- [ ] Preview URL is assigned
- [ ] Test all pages on preview URL

### 5. Domain Configuration

- [ ] Purchase domain on registrar (GoDaddy, Namecheap, etc.)
- [ ] In Vercel → Domains → Add domain
- [ ] Transfer nameservers to Vercel's DNS
- [ ] Wait for DNS propagation (can take 24–48 hours)
- [ ] Test on production domain (momhood.in)

---

## Deployment to Netlify

### 1. Prepare Repository

Same as Vercel (see above)

### 2. Netlify Setup

- [ ] Create account on [netlify.com](https://netlify.com) (free tier)
- [ ] Click "New site from Git"
- [ ] Select GitHub repository
- [ ] Choose branch: `main`

### 3. Build Settings

- [ ] Build command: `npm run build`
- [ ] Publish directory: `.next`
- [ ] Set environment variables (as above)

### 4. Deploy

- [ ] Click "Deploy site"
- [ ] Netlify builds and deploys automatically
- [ ] Preview URL assigned
- [ ] Test all pages on preview

### 5. Domain Configuration

- [ ] In Netlify → Domain settings → Add domain
- [ ] Update DNS records at your registrar to point to Netlify
- [ ] Test on production domain

---

## Post-Deployment

### Core Functionality

- [ ] Homepage loads without errors
- [ ] Blog listing page displays articles
- [ ] Single article page renders correctly
- [ ] Category pages work (pregnancy, new-mom, toddler, working-mom)
- [ ] Resources page displays guides
- [ ] Contact form submits successfully
- [ ] Newsletter signup works (check emails if possible)
- [ ] 404 page shows for nonexistent routes
- [ ] Footer links work
- [ ] Header/navigation sticky on scroll (desktop)

### Mobile Testing

- [ ] Hamburger menu opens/closes on mobile
- [ ] Text readable without zooming
- [ ] Touch targets ≥44×44px
- [ ] No horizontal scroll
- [ ] Forms usable on mobile

### Performance

- [ ] Page loads in <3 seconds
- [ ] Core Web Vitals pass (Lighthouse score >90)
- [ ] Images lazy-load correctly
- [ ] No console errors in browser DevTools

### SEO

- [ ] Google Search Console verifies sitemap
- [ ] Meta tags correct in page source (DevTools → Head)
- [ ] Canonical URLs present
- [ ] Open Graph tags work (test with social preview tools)
- [ ] robots.txt accessible at `/robots.txt`

### Security & Compliance

- [ ] HTTPS enabled (auto on Vercel/Netlify)
- [ ] Cookie consent works & stores preference
- [ ] Medical disclaimer visible on every page
- [ ] Privacy Policy & Terms of Use accessible
- [ ] Contact form doesn't leak data (check logs)

### Analytics (Optional)

- [ ] Google Analytics setup (if desired)
- [ ] Cookie consent **must** be given before GA loads
- [ ] Verify GA tracks pageviews

---

## URL Structure Verification

Test these URLs exist and respond with 200 status:

- [ ] `https://momhood.in/` (Home)
- [ ] `https://momhood.in/blog` (Blog listing)
- [ ] `https://momhood.in/blog/third-trimester-checklist` (Article)
- [ ] `https://momhood.in/category/pregnancy` (Pregnancy category)
- [ ] `https://momhood.in/category/new-mom` (New Mom category)
- [ ] `https://momhood.in/category/toddler` (Toddler category)
- [ ] `https://momhood.in/category/working-mom` (Working Mom category)
- [ ] `https://momhood.in/resources` (Resources)
- [ ] `https://momhood.in/about` (About)
- [ ] `https://momhood.in/contact` (Contact)
- [ ] `https://momhood.in/privacy-policy` (Privacy)
- [ ] `https://momhood.in/terms` (Terms)
- [ ] `https://momhood.in/nonexistent` (Should return 404)

---

## SEO & Indexing

- [ ] Submit sitemap to Google Search Console: `https://momhood.in/sitemap.xml`
- [ ] Submit sitemap to Bing Webmaster Tools
- [ ] Monitor crawl errors in Search Console
- [ ] Verify robots.txt allows crawling: `https://momhood.in/robots.txt`
- [ ] Test Open Graph tags: Use Meta Debugger or Twitter Card validator
- [ ] Check JSON-LD validates: Use Google Structured Data Testing Tool

---

## Monitoring & Maintenance

### Ongoing

- [ ] Set up Vercel/Netlify alerts for build failures
- [ ] Monitor error logs for JavaScript errors
- [ ] Check page speed monthly (Lighthouse, PageSpeed Insights)
- [ ] Update content regularly (articles, resources)
- [ ] Test forms monthly to ensure delivery

### Updates

- [ ] Plan for Next.js version updates (quarterly)
- [ ] Update dependencies: `npm update` (monthly)
- [ ] Security patches: `npm audit` and fix vulnerabilities
- [ ] Renew SSL certificate (auto on Vercel/Netlify)

---

## Rollback Plan

If deployment has critical issues:

### Vercel

```bash
# Revert to previous deployment
vercel rollback
```

### Netlify

- Go to Netlify Dashboard → Deploys
- Click on a previous successful deploy
- Click "Restore this deploy"

---

## Post-Launch Optimization

- [ ] Enable Vercel Analytics to monitor performance
- [ ] Set up Google Search Console crawl rate
- [ ] Review search console issues (if any)
- [ ] Optimize images further if needed
- [ ] Add more sample articles (3–5 more)
- [ ] Set up email campaign for newsletter subscribers
- [ ] Create link-building strategy (social media, guest posts)

---

## Success Criteria

- ✅ All 13 pages deployed and accessible
- ✅ No 404 errors on internal links
- ✅ Mobile responsive on all devices
- ✅ SEO meta tags in place
- ✅ Cookie consent & legal pages live
- ✅ Forms functional
- ✅ Page speed >90 Lighthouse score
- ✅ Medical disclaimer visible site-wide

---

## Troubleshooting

### Build Fails on Vercel

1. Check error message in Vercel logs
2. Common fixes:
   - `npm install` and commit `package-lock.json`
   - Clear Next.js cache: `rm -rf .next`
   - Check TypeScript errors: `npx tsc --noEmit`

### Forms Not Submitting

- Ensure environment variables are set in deployment platform
- Check browser console for JavaScript errors
- Verify email service API key is correct

### Images Not Loading

- Verify gradients appear in browser (might be CSS issue)
- Check SVG syntax in components
- Test with `npm run build && npm start` locally first

### Mobile Menu Not Working

- Check that `<button>` element has correct onClick handler
- Verify Tailwind CSS builds include responsive utilities

---

## Documentation

- [ ] README.md in root directory
- [ ] `.env.example` matches deployment env vars
- [ ] DELIVERABLES.md lists all features
- [ ] Links to Privacy Policy & Terms visible

---

## Final Checks

- [ ] Domain points to correct Vercel/Netlify deployment
- [ ] SSL certificate installed (check for 🔒 in browser)
- [ ] Website loading without warnings or errors
- [ ] Share link with team for final review
- [ ] Plan press release or social media announcement

---

**Launch Date:** ____________  
**Deployed By:** ____________  
**Verified By:** ____________

---

**All checks complete? You're ready to launch! 🎉**

