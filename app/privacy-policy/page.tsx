import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy — Momhood',
  description: 'Learn how Momhood collects, uses, and protects your personal information.',
  openGraph: {
    title: 'Privacy Policy — Momhood',
    url: 'https://momhood.in/privacy-policy',
  },
};

export default function PrivacyPolicy() {
  return (
    <>
      <section className="bg-bg-soft py-12 md:py-16 border-b border-border">
        <div className="max-w-container mx-auto px-4 md:px-6">
          <h1 className="font-display font-bold text-h1 text-text-dark mb-2">
            Privacy Policy
          </h1>
          <p className="text-body text-text-muted">
            Last updated: March 2024
          </p>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 md:px-6 py-12 md:py-16">
        <p className="text-body text-text-mid mb-8">
          At Momhood, we are committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and otherwise handle your information when you use our website and services.
        </p>

        <section className="mb-8">
          <h2 className="font-display font-bold text-h2 text-text-dark mb-4">
            1. Information We Collect
          </h2>
          <p className="text-body text-text-mid mb-4">
            <strong>Newsletter Sign-Up:</strong> When you subscribe to our newsletter, we collect your email address. This helps us send you weekly tips and updates.
          </p>
          <p className="text-body text-text-mid mb-4">
            <strong>Contact Form:</strong> If you submit the contact form, we collect your name, email, subject, and message to respond to your inquiry.
          </p>
          <p className="text-body text-text-mid">
            <strong>Cookies & Analytics:</strong> We use cookies and web analytics (after obtaining your consent) to understand how you use our website and improve our content.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="font-display font-bold text-h2 text-text-dark mb-4">
            2. How We Use Your Information
          </h2>
          <ul className="space-y-3 text-body text-text-mid">
            <li>• To send you weekly parenting tips and newsletter updates</li>
            <li>• To respond to your contact form submissions</li>
            <li>• To improve our website and user experience</li>
            <li>• To comply with legal obligations</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="font-display font-bold text-h2 text-text-dark mb-4">
            3. Data Storage & Security
          </h2>
          <p className="text-body text-text-mid mb-4">
            Your data is stored securely on encrypted servers. We do not share your personal information with third parties without your consent, except where required by law.
          </p>
          <p className="text-body text-text-mid">
            <strong>Newsletter Service Provider:</strong> Your email is stored with our newsletter service provider (details available upon request) who handles the distribution of our emails.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="font-display font-bold text-h2 text-text-dark mb-4">
            4. Cookies & Tracking
          </h2>
          <p className="text-body text-text-mid">
            We use cookies to remember your preferences and understand how you use our site. You can control cookie settings through your browser. Importantly, we do not load analytics scripts until you explicitly consent (via our cookie banner).
          </p>
        </section>

        <section className="mb-8">
          <h2 className="font-display font-bold text-h2 text-text-dark mb-4">
            5. Your Rights
          </h2>
          <p className="text-body text-text-mid mb-4">
            Under Indian law (IT Act 2000 and proposed PDPB), you have the right to:
          </p>
          <ul className="space-y-3 text-body text-text-mid mb-4">
            <li>• Access the personal data we hold about you</li>
            <li>• Request correction of inaccurate data</li>
            <li>• Request deletion of your data (right to be forgotten)</li>
            <li>• Withdraw your consent for newsletter subscriptions anytime</li>
          </ul>
          <p className="text-body text-text-mid">
            To exercise any of these rights, email <a href="mailto:privacy@momhood.in" className="text-primary hover:text-primary-light">privacy@momhood.in</a>. We will respond within 30 days.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="font-display font-bold text-h2 text-text-dark mb-4">
            6. Third-Party Services
          </h2>
          <p className="text-body text-text-mid">
            Our website uses Google Fonts (no data collection), and a newsletter service provider. These third parties have their own privacy policies. We do not use external analytics services until you consent via our cookie banner.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="font-display font-bold text-h2 text-text-dark mb-4">
            7. Unsubscribe
          </h2>
          <p className="text-body text-text-mid">
            Every newsletter email contains an unsubscribe link. You can also email us at <a href="mailto:hello@momhood.in" className="text-primary hover:text-primary-light">hello@momhood.in</a> to discontinue communications.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="font-display font-bold text-h2 text-text-dark mb-4">
            8. Contact Us
          </h2>
          <p className="text-body text-text-mid">
            If you have questions about this Privacy Policy or our data practices:
          </p>
          <p className="text-body text-text-mid mt-4">
            <strong>Email:</strong> <a href="mailto:privacy@momhood.in" className="text-primary hover:text-primary-light">privacy@momhood.in</a><br />
            <strong>For data requests:</strong> <a href="mailto:privacy@momhood.in" className="text-primary hover:text-primary-light">privacy@momhood.in</a>
          </p>
        </section>
      </div>
    </>
  );
}
