'use client';

import { useEffect, useState } from 'react';

export default function CookieConsent() {
  const [showConsent, setShowConsent] = useState(false);

  useEffect(() => {
    const hasConsent = localStorage.getItem('momhood_cookie_consent');
    if (!hasConsent) {
      setShowConsent(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('momhood_cookie_consent', 'accepted');
    localStorage.setItem('momhood_cookie_timestamp', new Date().toISOString());
    setShowConsent(false);
  };

  const handleReject = () => {
    localStorage.setItem('momhood_cookie_consent', 'rejected');
    setShowConsent(false);
  };

  if (!showConsent) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-text-dark text-white p-4 md:p-6 shadow-lg">
      <div className="max-w-container mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex-1">
            <p className="text-sm md:text-body">
              We use cookies to improve your experience. By using our site, you agree to our use of cookies.{' '}
              <a href="/privacy-policy" className="text-secondary hover:text-secondary-light underline">
                Read our Privacy Policy
              </a>
            </p>
          </div>
          <div className="flex gap-3 w-full md:w-auto">
            <button
              onClick={handleReject}
              className="flex-1 md:flex-none px-6 py-2 border border-white text-white rounded-button hover:bg-white hover:text-text-dark transition"
            >
              Reject
            </button>
            <button
              onClick={handleAccept}
              className="flex-1 md:flex-none px-6 py-2 bg-primary text-white rounded-button hover:bg-primary-light transition"
            >
              Accept
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
