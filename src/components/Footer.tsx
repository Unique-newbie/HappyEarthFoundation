import Link from 'next/link';
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube, FaLinkedinIn } from 'react-icons/fa';
import { HiMail, HiPhone, HiLocationMarker } from 'react-icons/hi';

export default function Footer() {
  return (
    <footer className="bg-[var(--color-bg-alt)] border-t border-[var(--color-border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* About Column */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-[var(--color-primary)] flex items-center justify-center text-white text-lg">
                🌍
              </div>
              <div>
                <span className="font-bold text-lg text-[var(--color-text)]">Happy Earth</span>
                <span className="block text-[10px] tracking-wider uppercase text-[var(--color-text-muted)]">Foundation</span>
              </div>
            </div>
            <p className="text-[var(--color-text-secondary)] text-sm leading-relaxed mb-6">
              Dedicated to nature conservation, community education, healthcare access, and social welfare. Together, we build a happier earth.
            </p>
            <div className="flex gap-3">
              {[
                { icon: <FaFacebookF />, href: '#' },
                { icon: <FaTwitter />, href: '#' },
                { icon: <FaInstagram />, href: '#' },
                { icon: <FaYoutube />, href: '#' },
                { icon: <FaLinkedinIn />, href: '#' },
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  className="w-9 h-9 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] flex items-center justify-center hover:bg-[var(--color-primary)] hover:text-white transition-all duration-200"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[var(--color-text)] font-bold mb-4 text-lg">Quick Links</h4>
            <ul className="space-y-2.5">
              {['About Us', 'Campaigns', 'Volunteer', 'Donate', 'Contact', 'Gallery'].map((item) => (
                <li key={item}>
                  <Link
                    href={`/${item.toLowerCase().replace(' ', '-')}`}
                    className="text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] text-sm transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary)] opacity-0 group-hover:opacity-100 transition-opacity" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-[var(--color-text)] font-bold mb-4 text-lg">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-[var(--color-text-secondary)]">
                <HiLocationMarker className="text-[var(--color-primary)] mt-0.5 flex-shrink-0" size={18} />
                <span>123 Green Valley Road, Sector 15,<br />New Delhi, India - 110001</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-[var(--color-text-secondary)]">
                <HiPhone className="text-[var(--color-primary)] flex-shrink-0" size={18} />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-[var(--color-text-secondary)]">
                <HiMail className="text-[var(--color-primary)] flex-shrink-0" size={18} />
                <span>info@happyearthfoundation.org</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-[var(--color-text)] font-bold mb-4 text-lg">Newsletter</h4>
            <p className="text-sm text-[var(--color-text-secondary)] mb-4">
              Subscribe to get updates on our latest campaigns and impact stories.
            </p>
            <form className="flex flex-col gap-3">
              <input
                type="email"
                placeholder="Your email address"
                className="px-4 py-2.5 rounded-lg bg-[var(--color-bg-card)] border border-[var(--color-border)] text-[var(--color-text)] text-sm placeholder:text-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-primary)] transition-colors"
              />
              <button
                type="submit"
                className="px-4 py-2.5 bg-[var(--color-primary)] text-white rounded-lg text-sm font-semibold hover:bg-[var(--color-primary-light)] transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[var(--color-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-sm text-[var(--color-text-muted)]">
            © 2025 Happy Earth Foundation. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-[var(--color-text-muted)]">
            <Link href="/privacy" className="hover:text-[var(--color-primary)] transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-[var(--color-primary)] transition-colors">Terms of Use</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
