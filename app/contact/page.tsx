import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact — Momhood | Get in Touch',
  description: 'Have a question or feedback? Reach out to the Momhood team. We typically respond within 2–3 business days.',
  openGraph: {
    title: 'Contact Momhood',
    url: 'https://momhood.in/contact',
  },
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-bg-soft py-12 md:py-16 border-b border-border">
        <div className="max-w-container mx-auto px-4 md:px-6">
          <h1 className="font-display font-bold text-h1 text-text-dark mb-2">
            Get in Touch
          </h1>
          <p className="text-body text-text-mid">
            We'd love to hear from you. Shoot us an email or submit the form below.
          </p>
        </div>
      </section>

      <div className="max-w-2xl mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h2 className="font-display font-bold text-h3 text-text-dark mb-6">
              Contact Information
            </h2>
            <ul className="space-y-4">
              <li>
                <p className="text-sm text-text-muted uppercase font-semibold mb-1">Email</p>
                <p className="text-body"><a href="mailto:hello@momhood.in" className="text-primary hover:text-primary-light">hello@momhood.in</a></p>
              </li>
              <li>
                <p className="text-sm text-text-muted uppercase font-semibold mb-1">Response Time</p>
                <p className="text-body">We typically respond within 2–3 business days</p>
              </li>
              <li>
                <p className="text-sm text-text-muted uppercase font-semibold mb-1">For Privacy Matters</p>
                <p className="text-body"><a href="mailto:privacy@momhood.in" className="text-primary hover:text-primary-light">privacy@momhood.in</a></p>
              </li>
            </ul>
          </div>

          {/* Form */}
          <div>
            <form className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-text-dark mb-2">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  className="w-full px-4 py-3 rounded-button border border-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-text-dark mb-2">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  className="w-full px-4 py-3 rounded-button border border-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-semibold text-text-dark mb-2">
                  Subject
                </label>
                <select
                  id="subject"
                  required
                  className="w-full px-4 py-3 rounded-button border border-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <option value="">Select a subject</option>
                  <option value="general">General Inquiry</option>
                  <option value="feedback">Feedback</option>
                  <option value="guest-post">Guest Post Pitch</option>
                  <option value="collaboration">Brand Collaboration</option>
                  <option value="error">Report an Error</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-text-dark mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={6}
                  className="w-full px-4 py-3 rounded-button border border-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  placeholder="Your message..."
                />
              </div>

              {/* CAPTCHA Placeholder */}
              <div className="p-3 border border-gray-300 rounded-button bg-gray-50 text-sm text-gray-600">
                {/* Uncomment when ready to integrate reCAPTCHA
                <div className="g-recaptcha" data-sitekey="YOUR_RECAPTCHA_SITE_KEY"></div>
                */}
                reCAPTCHA placeholder
              </div>

              <button
                type="submit"
                className="w-full px-6 py-3 bg-primary text-white rounded-button font-semibold hover:bg-primary-light transition"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
