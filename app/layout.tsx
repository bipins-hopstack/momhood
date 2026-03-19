import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CookieConsent from '@/components/CookieConsent';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: 'Momhood — Parenting Tips India',
  description: 'Expert-backed parenting advice for every stage of motherhood. From pregnancy to working mom life.',
  metadataBase: new URL('https://momhood.in'),
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://momhood.in',
    siteName: 'Momhood',
    images: [
      {
        url: 'https://momhood.in/og/home.png',
        width: 1200,
        height: 630,
        alt: 'Momhood - Your village for every chapter of motherhood',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Momhood — Parenting Tips India',
    description: 'Expert-backed parenting advice for every stage of motherhood.',
    images: ['https://momhood.in/og/home.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href="https://momhood.in" />
      </head>
      <body>
        <a href="#main-content" className="skip-to-main">
          Skip to main content
        </a>
        <Header />
        <main id="main-content" role="main">
          {children}
        </main>
        <Footer />
        <CookieConsent />

        {/* JSON-LD Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'Momhood',
              url: 'https://momhood.in',
              logo: 'https://momhood.in/logo.svg',
              description: 'Indian parenting blog for women across all stages of motherhood',
              sameAs: [
                'https://instagram.com/momhoodin',
                'https://pinterest.com/momhoodin',
                'https://youtube.com/@momhoodin',
              ],
              contactPoint: {
                '@type': 'ContactPoint',
                contactType: 'Customer Support',
                email: 'hello@momhood.in',
              },
            }),
          }}
        />
      </body>
    </html>
  );
}
