import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Instagram, Play, Share2, Bookmark } from 'lucide-react';

export function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');
  const [message, setMessage] = useState('');

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(cleaned)) {
      setStatus('error');
      setMessage('Please enter a valid email address.');
      return;
    }
    setStatus('success');
    setMessage('Welcome to the softly. list — your 10% note is on its way.');
    setEmail('');
  };

  return (
    <footer className="mt-14 px-3 pb-4 sm:px-6 lg:px-8">
      <div className="relative mx-auto max-w-[1160px] overflow-hidden rounded-[28px] bg-[#A3202F] px-6 pt-12 pb-8 text-[#FDEEEE] sm:rounded-[32px] sm:px-12 sm:pt-14">
        {/* Organic soft tonal curves matching reference */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-16 h-80 w-80 rounded-full bg-white/[0.06]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -bottom-24 h-96 w-96 rounded-full bg-[#7A1320]/55"
        />

        <div className="relative z-10 grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Wordmark */}
          <div className="md:col-span-3">
            <Link
              to="/"
              className="inline-block text-[26px] font-bold tracking-[-0.03em] text-white"
            >
              softly.
            </Link>
          </div>

          {/* Shop Links */}
          <div className="md:col-span-2">
            <h3 className="text-sm font-semibold text-white">Shop</h3>
            <ul className="mt-3.5 space-y-2.5 text-sm text-[#FADADD]">
              <li>
                <Link
                  to="/shop?category=Cleansers"
                  className="transition-colors hover:text-white"
                >
                  Cleansers
                </Link>
              </li>
              <li>
                <Link
                  to="/shop?category=Serums"
                  className="transition-colors hover:text-white"
                >
                  Serums
                </Link>
              </li>
              <li>
                <Link
                  to="/shop?category=Moisturizers"
                  className="transition-colors hover:text-white"
                >
                  Moisturizers
                </Link>
              </li>
              <li>
                <Link
                  to="/shop?category=Lip%20Care"
                  className="transition-colors hover:text-white"
                >
                  Lip Care
                </Link>
              </li>
              <li>
                <Link
                  to="/shop?category=SPF"
                  className="transition-colors hover:text-white"
                >
                  SPF
                </Link>
              </li>
            </ul>
          </div>

          {/* About Links */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-white">About</h3>
            <ul className="mt-3.5 space-y-2.5 text-sm text-[#FADADD]">
              <li>
                <Link to="/about" className="transition-colors hover:text-white">
                  Our story
                </Link>
              </li>
              <li>
                <Link
                  to="/about#sustainability"
                  className="transition-colors hover:text-white"
                >
                  Sustainability
                </Link>
              </li>
              <li>
                <Link to="/journal" className="transition-colors hover:text-white">
                  Journal
                </Link>
              </li>
              <li>
                <Link
                  to="/about#faq"
                  className="transition-colors hover:text-white"
                >
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold text-white">Stay in the loop</h3>
            <p className="mt-2 text-sm text-[#FADADD]">
              Get skincare tips and exclusive offers.
            </p>

            <form onSubmit={handleSubscribe} noValidate className="mt-4">
              <div className="flex items-center rounded-full bg-white p-1.5 pl-4">
                <label htmlFor="footer-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  placeholder="Your email"
                  className="w-full bg-transparent text-sm text-[#3D0E16] placeholder-[#703C44]/60 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#A3202F] text-white transition-colors hover:bg-[#8A1926]"
                >
                  {status === 'success' ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <ArrowRight className="h-4 w-4" />
                  )}
                </button>
              </div>
              {status !== 'idle' && (
                <p
                  className={`mt-2 text-xs ${
                    status === 'error' ? 'text-[#FFE2E6]' : 'text-white'
                  }`}
                >
                  {message}
                </p>
              )}
            </form>

            <div className="mt-5 flex items-center gap-4 text-[#FADADD]">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="softly. on Instagram"
                className="transition-colors hover:text-white"
              >
                <Instagram className="h-[18px] w-[18px]" />
              </a>
              <Link
                to="/journal"
                aria-label="softly. Beauty Journal"
                className="transition-colors hover:text-white"
              >
                <Bookmark className="h-[18px] w-[18px]" />
              </Link>
              <Link
                to="/rewards"
                aria-label="softly. Community"
                className="transition-colors hover:text-white"
              >
                <Share2 className="h-[18px] w-[18px]" />
              </Link>
              <Link
                to="/about"
                aria-label="softly. Routine Stories"
                className="transition-colors hover:text-white"
              >
                <Play className="h-[18px] w-[18px]" />
              </Link>
            </div>
          </div>
        </div>

        <div className="relative z-10 mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-6 text-xs text-[#FADADD] sm:flex-row sm:items-center">
          <p>© 2026 softly. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/terms" className="transition-colors hover:text-white">
              Terms
            </Link>
            <Link to="/privacy" className="transition-colors hover:text-white">
              Privacy
            </Link>
            <Link to="/contact" className="transition-colors hover:text-white">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
