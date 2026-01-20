import React, { useState, useEffect } from "react";
import { Link } from "react-router";
import { Heart, Mail, Phone, MapPin, ArrowUp } from "lucide-react";

const Footer = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <footer className="bg-gradient-to-r from-purple-950 to-pink-900 text-white">
        <div className="section-container py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* About Section */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Heart style={{ color: 'var(--accent-red)' }} size={24} />
                <h3 className="text-xl font-bold">Blood Donation</h3>
              </div>
              <p className="text-white/70 mb-4">
                Connecting donors with those in need. Every donation saves lives.
              </p>
              <div className="flex gap-3">
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full hover:bg-base-content/10 transition">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" className="fill-current">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"></path>
                  </svg>
                </a>
                <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full hover:bg-base-content/10 transition">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" className="fill-current">
                    <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"></path>
                  </svg>
                </a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full hover:bg-base-content/10 transition">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" className="fill-current">
                    <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"></path>
                  </svg>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-bold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><Link to="/" className="hover:text-[var(--accent-red)] transition">Home</Link></li>
                <li><Link to="/about" className="hover:text-[var(--accent-red)] transition">About Us</Link></li>
                <li><Link to="/donation-requests" className="hover:text-[var(--accent-red)] transition">Donation Requests</Link></li>
                <li><Link to="/search-donors" className="hover:text-[var(--accent-red)] transition">Search Donors</Link></li>
                <li><Link to="/blog" className="hover:text-[var(--accent-red)] transition">Blog</Link></li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h3 className="text-lg font-bold mb-4">Support</h3>
              <ul className="space-y-2">
                <li><Link to="/help" className="hover:text-[var(--accent-red)] transition">Help Center</Link></li>
                <li><Link to="/contact" className="hover:text-[var(--accent-red)] transition">Contact Us</Link></li>
                <li><Link to="/privacy" className="hover:text-[var(--accent-red)] transition">Privacy Policy</Link></li>
                <li><Link to="/terms" className="hover:text-[var(--accent-red)] transition">Terms of Service</Link></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-lg font-bold mb-4">Contact Info</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <Phone size={18} className="text-white/60 mt-1 flex-shrink-0" />
                  <span className="text-sm">+1 (555) 123-4567</span>
                </li>
                <li className="flex items-start gap-2">
                  <Mail size={18} className="text-white/60 mt-1 flex-shrink-0" />
                  <span className="text-sm">support@blooddonation.org</span>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin size={18} className="text-white/60 mt-1 flex-shrink-0" />
                  <span className="text-sm">123 Health Street, Medical City, MC 12345</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-base-content/10">
          <div className="section-container py-6">
            <div className="text-center">
              <p className="text-sm text-white/70">
                © {new Date().getFullYear()} Blood Donation Platform. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110 z-50"
          style={{ 
            backgroundColor: 'var(--accent-red)',
            color: 'white'
          }}
          aria-label="Back to top"
        >
          <ArrowUp size={24} />
        </button>
      )}
    </>
  );
};

export default Footer;
