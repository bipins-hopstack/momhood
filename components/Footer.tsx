import Link from 'next/link';

// Instagram SVG Icon
const InstagramIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1 1 12.324 0 6.162 6.162 0 0 1-12.324 0zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm4.965-10.322a1.44 1.44 0 1 1 2.881.001 1.44 1.44 0 0 1-2.881-.001z" />
  </svg>
);

// Pinterest SVG Icon
const PinterestIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.222-.937 1.529-6.461 1.529-6.461s-.389-.779-.389-1.937c0-1.811.933-3.163 2.097-3.163 1.988 0 2.882 1.314 2.882 2.989 0 1.817-1.131 4.533-1.714 7.051-.48 2.013 1.014 3.664 3.015 3.664 3.619 0 6.423-3.838 6.423-9.628 0-5.036-3.588-8.574-8.73-8.574-5.98 0-9.499 4.547-9.499 9.267 0 1.875.631 3.874 1.778 5.114.2.237.245.449.167.688l-.278 1.181c-.095.378-.314.451-.695.271-1.945-.898-3.126-3.72-3.126-5.984 0-6.542 4.853-12.545 13.978-12.545 7.368 0 13.679 5.287 13.679 12.355 0 7.383-4.694 13.318-11.213 13.318-2.189 0-4.247-.571-6.003-1.554l-.735.279c-.253.122-.567.122-.757 0-.095-.378 2.053-8.711 2.2-9.264.091-.391.023-.804-.216-1.061z" />
  </svg>
);

// YouTube SVG Icon
const YouTubeIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-text-dark text-white">
      {/* Main Footer Content */}
      <div className="max-w-container mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* About */}
          <div>
            <h3 className="font-display font-bold text-lg mb-4 text-white">About Momhood</h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              Your village for every chapter of motherhood. Expert-backed advice for pregnancy, newborn care, toddler years, and working moms.
            </p>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-display font-bold text-lg mb-4 text-white">Categories</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="/category/pregnancy" className="hover:text-secondary transition">Pregnancy</a></li>
              <li><a href="/category/new-mom" className="hover:text-secondary transition">New Mom</a></li>
              <li><a href="/category/toddler" className="hover:text-secondary transition">Toddler</a></li>
              <li><a href="/category/working-mom" className="hover:text-secondary transition">Working Mom</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-display font-bold text-lg mb-4 text-white">Resources</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="/resources" className="hover:text-secondary transition">Free Guides</a></li>
              <li><a href="/about" className="hover:text-secondary transition">Our Mission</a></li>
              <li><a href="/contact" className="hover:text-secondary transition">Get in Touch</a></li>
              <li><a href="/privacy-policy" className="hover:text-secondary transition">Privacy</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-display font-bold text-lg mb-4 text-white">Legal</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="/privacy-policy" className="hover:text-secondary transition">Privacy Policy</a></li>
              <li><a href="/terms" className="hover:text-secondary transition">Terms of Use</a></li>
              <li><a href="mailto:privacy@momhood.in" className="hover:text-secondary transition">Data Requests</a></li>
            </ul>
          </div>
        </div>

        {/* Social Icons */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex justify-center gap-6 mb-6">
            <a href={process.env.NEXT_PUBLIC_INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" 
               className="text-gray-300 hover:text-secondary transition" aria-label="Instagram">
              <InstagramIcon />
            </a>
            <a href={process.env.NEXT_PUBLIC_PINTEREST_URL} target="_blank" rel="noopener noreferrer"
               className="text-gray-300 hover:text-secondary transition" aria-label="Pinterest">
              <PinterestIcon />
            </a>
            <a href={process.env.NEXT_PUBLIC_YOUTUBE_URL} target="_blank" rel="noopener noreferrer"
               className="text-gray-300 hover:text-secondary transition" aria-label="YouTube">
              <YouTubeIcon />
            </a>
          </div>

          {/* Copyright & Disclaimer */}
          <div className="text-center border-t border-gray-700 pt-6">
            <p className="text-xs text-gray-400 mb-4">
              © {currentYear} Momhood. All rights reserved.
            </p>
            <p className="text-xs text-gray-400 leading-relaxed max-w-2xl mx-auto">
              <strong>Medical Disclaimer:</strong> The information on momhood.in is for general informational and educational purposes only. 
              It does not constitute medical advice. Always consult a qualified doctor or healthcare professional before making health decisions 
              for yourself or your child.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
