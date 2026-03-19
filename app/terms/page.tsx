import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Use — Momhood',
  description: 'Read the terms and conditions for using the Momhood website and services.',
  openGraph: {
    title: 'Terms of Use — Momhood',
    url: 'https://momhood.in/terms',
  },
};

export default function TermsPage() {
  return (
    <>
      <section className="bg-bg-soft py-12 md:py-16 border-b border-border">
        <div className="max-w-container mx-auto px-4 md:px-6">
          <h1 className="font-display font-bold text-h1 text-text-dark mb-2">
            Terms of Use
          </h1>
          <p className="text-body text-text-muted">
            Last updated: March 2024
          </p>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 md:px-6 py-12 md:py-16">
        <section className="mb-8">
          <h2 className="font-display font-bold text-h2 text-text-dark mb-4">
            1. Acceptance of Terms
          </h2>
          <p className="text-body text-text-mid">
            By accessing and using Momhood (momhood.in), you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by or want to comply with these Terms of Use, do not use this service.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="font-display font-bold text-h2 text-text-dark mb-4">
            2. Use License
          </h2>
          <p className="text-body text-text-mid mb-4">
            Permission is granted to temporarily download one copy of the materials (information or software) on Momhood for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
          </p>
          <ul className="space-y-2 text-body text-text-mid ml-4">
            <li>• Modify or copy the materials</li>
            <li>• Use the materials for any commercial purpose or for any public display</li>
            <li>• Attempt to decompile or reverse engineer any software</li>
            <li>• Remove any copyright or proprietary notations</li>
            <li>• Transfer the materials to another person or "mirror" the materials</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="font-display font-bold text-h2 text-text-dark mb-4">
            3. Disclaimer of Medical Advice
          </h2>
          <p className="text-body text-text-mid">
            <strong>Important:</strong> The information provided on Momhood is for educational and informational purposes only. It does not constitute medical advice, diagnosis, or treatment. Always consult a qualified healthcare professional before making decisions regarding your health or your child's health. Never disregard professional medical advice based on information from this website.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="font-display font-bold text-h2 text-text-dark mb-4">
            4. Limitation of Liability
          </h2>
          <p className="text-body text-text-mid">
            In no event shall Momhood or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Momhood.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="font-display font-bold text-h2 text-text-dark mb-4">
            5. Accuracy of Materials
          </h2>
          <p className="text-body text-text-mid">
            Momhood makes every effort to ensure that all materials on the site are accurate and current. However, we do not warrant the accuracy, completeness, or timeliness of the materials. If you find an error, please report it to <a href="mailto:hello@momhood.in" className="text-primary hover:text-primary-light">hello@momhood.in</a>.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="font-display font-bold text-h2 text-text-dark mb-4">
            6. Links to Third Parties
          </h2>
          <p className="text-body text-text-mid">
            Momhood may contain links to websites operated by third parties. We are not responsible for the content, accuracy, or practices of external websites. Your use of third-party websites is at your own risk and subject to their terms.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="font-display font-bold text-h2 text-text-dark mb-4">
            7. Modifications
          </h2>
          <p className="text-body text-text-mid">
            Momhood may revise these terms of use at any time. Your continued use of the website following the posting of revised Terms of Use means that you accept and agree to the changes.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="font-display font-bold text-h2 text-text-dark mb-4">
            8. Governing Law
          </h2>
          <p className="text-body text-text-mid">
            These terms of use are governed by and construed in accordance with the laws of India, and you irrevocably submit to the exclusive jurisdiction of the courts in India.
          </p>
        </section>

        <section>
          <h2 className="font-display font-bold text-h2 text-text-dark mb-4">
            9. Contact
          </h2>
          <p className="text-body text-text-mid">
            If you have any questions about these Terms of Use, please contact us at <a href="mailto:hello@momhood.in" className="text-primary hover:text-primary-light">hello@momhood.in</a>.
          </p>
        </section>
      </div>
    </>
  );
}
