import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About — Momhood | Our Mission & Values',
  description: 'Learn about Momhood: our mission to empower Indian mothers with expert-backed parenting advice, our editorial standards, and our team.',
  openGraph: {
    title: 'About Momhood',
    url: 'https://momhood.in/about',
  },
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-bg-soft py-12 md:py-16 border-b border-border">
        <div className="max-w-container mx-auto px-4 md:px-6">
          <h1 className="font-display font-bold text-h1 text-text-dark mb-2">
            About Momhood
          </h1>
          <p className="text-body text-text-mid">
            Our story, mission, and commitment to empowering mothers across India
          </p>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 md:px-6 py-12 md:py-16">
        <section className="mb-12">
          <h2 className="font-display font-bold text-h2 text-text-dark mb-4">Our Story</h2>
          <p className="text-body text-text-mid mb-4">
            Momhood was born from a simple realization: motherhood in India is often lonely, unsupported, and filled with conflicting advice. Whether you're carrying your first baby, struggling with 3 a.m. feeding sessions, or juggling board meetings while pumping in a conference room, you deserve a space where your questions matter and your choices are respected.
          </p>
          <p className="text-body text-text-mid">
            We created Momhood to be that village—a place where experienced moms, healthcare professionals, and lactation consultants come together to share real, judgment-free advice grounded in modern research and Indian cultural values.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="font-display font-bold text-h2 text-text-dark mb-4">Our Mission</h2>
          <div className="p-6 bg-secondary rounded-card">
            <p className="text-h3 font-display font-bold text-text-dark mb-3">
              "Your village for every chapter of motherhood"
            </p>
            <p className="text-text-mid">
              We provide expert-backed, culturally relevant parenting information that is accessible, empowering, and free from judgment. Every mother deserves support, knowledge, and community.
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="font-display font-bold text-h2 text-text-dark mb-4">Editorial Standards</h2>
          <p className="text-body text-text-mid mb-4">
            Every article on Momhood is written with care and rigorously fact-checked:
          </p>
          <ul className="space-y-3 mb-6">
            <li className="flex gap-3">
              <span className="text-primary font-bold">✓</span>
              <span className="text-text-mid"><strong>Expert Review:</strong> All health-related content is reviewed by certified healthcare professionals</span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary font-bold">✓</span>
              <span className="text-text-mid"><strong>Research-Backed:</strong> We reference current medical literature and official guidelines</span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary font-bold">✓</span>
              <span className="text-text-mid"><strong>Culturally Relevant:</strong> Our advice is tailored to Indian mothers and healthcare systems</span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary font-bold">✓</span>
              <span className="text-text-mid"><strong>Inclusive & Non-Judgmental:</strong> Every parenting choice is valid. We respect YOUR decision</span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary font-bold">✓</span>
              <span className="text-text-mid"><strong>Updated Regularly:</strong> Medical advice changes. We update articles as new evidence emerges</span>
            </li>
          </ul>

          <div className="p-4 bg-red-50 border border-red-200 rounded-card text-sm text-red-900 mt-6">
            <p className="font-semibold mb-2">Medical Disclaimer</p>
            <p>
              The information on momhood.in is for general informational and educational purposes only. It does not constitute medical advice. Always consult a qualified doctor or healthcare professional before making health decisions for yourself or your child.
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="font-display font-bold text-h2 text-text-dark mb-4">Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { initials: 'MK', name: 'Dr. Meera Kapoor', role: 'Founder & Editor, OBGYN' },
              { initials: 'PS', name: 'Priya Sharma', role: 'Content Lead, Certified Lactation Consultant' },
              { initials: 'AD', name: 'Anjali Desai', role: 'Parenting Writer & Psychologist' },
            ].map((member) => (
              <div key={member.initials} className="text-center">
                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-2xl">
                  {member.initials}
                </div>
                <h3 className="font-semibold text-text-dark mb-1">{member.name}</h3>
                <p className="text-sm text-text-muted">{member.role}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="text-center p-8 bg-secondary rounded-card">
          <h2 className="font-display font-bold text-h3 text-text-dark mb-4">
            Join Our Community
          </h2>
          <p className="text-text-mid mb-6">
            Get weekly tips, real stories, and support from mothers like you.
          </p>
          <div className="flex flex-col md:flex-row gap-3 justify-center">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 md:flex-none md:w-64 px-4 py-2 rounded-button border border-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            />
            <button className="px-8 py-2 bg-primary text-white rounded-button font-semibold hover:bg-primary-light transition">
              Subscribe
            </button>
          </div>
        </section>
      </div>
    </>
  );
}
