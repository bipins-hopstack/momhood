import Link from 'next/link';

export const metadata = {
  title: '404 — Page Not Found — Momhood',
};

export default function NotFound() {
  return (
    <div className="min-h-96 flex items-center justify-center bg-bg-soft">
      <div className="max-w-2xl mx-auto px-4 md:px-6 text-center py-20">
        <div className="text-6xl font-bold text-primary mb-4">404</div>
        <h1 className="font-display font-bold text-h1 text-text-dark mb-3">
          Page Not Found
        </h1>
        <p className="text-body text-text-mid mb-8">
          It looks like this page wandered off like a toddler from their mom. Let's get you back on track.
        </p>
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="px-8 py-3 bg-primary text-white rounded-button font-semibold hover:bg-primary-light transition"
          >
            Back to Home
          </Link>
          <Link
            href="/blog"
            className="px-8 py-3 border-2 border-primary text-primary rounded-button font-semibold hover:bg-primary hover:text-white transition"
          >
            Browse Articles
          </Link>
        </div>
      </div>
    </div>
  );
}
