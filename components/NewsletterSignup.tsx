'use client';

import { FormEvent, useState } from 'react';

export function NewsletterSignup() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [agreed, setAgreed] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!agreed) {
      alert('Please agree to receive email communications');
      return;
    }

    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setSubmitted(true);
    setEmail('');
    setAgreed(false);
    setLoading(false);

    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section className="bg-bg-soft py-12 md:py-16">
      <div className="max-w-2xl mx-auto px-4 md:px-6 text-center">
        <h2 className="font-display font-bold text-h1 text-text-dark mb-3">
          Get Weekly Mom-Approved Tips, Straight to Your Inbox
        </h2>
        <p className="text-body text-text-mid mb-8">
          Expert advice, real experiences, and practical strategies delivered fresh every week.
        </p>

        {submitted ? (
          <div className="bg-green-50 border border-green-200 rounded-card p-6 text-green-900">
            <p className="font-semibold">Thanks for subscribing! Check your email to confirm.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-3 mb-4">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="flex-1 px-4 py-3 rounded-button border border-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            />
            <button
              type="submit"
              disabled={loading}
              className="px-8 py-3 bg-primary text-white rounded-button font-semibold hover:bg-primary-light transition disabled:opacity-50"
            >
              {loading ? 'Subscribing...' : 'Yes, Send Me Tips!'}
            </button>
          </form>
        )}

        <div className="flex items-start gap-3">
          <input
            type="checkbox"
            id="gdpr"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="mt-1 w-4 h-4 rounded"
          />
          <label htmlFor="gdpr" className="text-xs md:text-caption text-text-muted">
            I agree to receive email communications from Momhood. I can unsubscribe anytime.
            We respect your privacy as per our{' '}
            <a href="/privacy-policy" className="text-primary hover:underline">
              Privacy Policy
            </a>
            .
          </label>
        </div>

        <p className="text-caption text-text-muted mt-4">
          No spam. Unsubscribe anytime. We respect your inbox.
        </p>
      </div>
    </section>
  );
}
