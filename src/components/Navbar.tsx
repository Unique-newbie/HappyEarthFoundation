'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useTheme } from '@/context/ThemeContext';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenu, HiX } from 'react-icons/hi';
import { FiSun, FiMoon } from 'react-icons/fi';
import { PiLeaf } from 'react-icons/pi';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Campaigns', href: '/campaigns' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'Volunteer', href: '/volunteer' },
  { name: 'Donate', href: '/donate' },
  { name: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const { theme, cycleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [isMobileOpen]);

  const themeIcon = theme === 'light' ? <FiSun size={20} /> : theme === 'dark' ? <FiMoon size={20} /> : <PiLeaf size={20} />;
  const themeLabel = theme === 'light' ? 'Light' : theme === 'dark' ? 'Dark' : 'Nature';

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[var(--color-bg)]/95 backdrop-blur-md shadow-lg border-b border-[var(--color-border)]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-full bg-[var(--color-primary)] flex items-center justify-center text-white font-bold text-lg transition-transform group-hover:scale-110">
                🌍
              </div>
              <div>
                <span className={`font-[var(--font-heading)] font-bold text-lg transition-colors ${
                  isScrolled ? 'text-[var(--color-text)]' : 'text-white'
                }`}>
                  Happy Earth
                </span>
                <span className={`block text-[10px] tracking-wider uppercase transition-colors ${
                  isScrolled ? 'text-[var(--color-text-muted)]' : 'text-white/70'
                }`}>
                  Foundation
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-[var(--color-primary)]/10 ${
                    isScrolled
                      ? 'text-[var(--color-text)] hover:text-[var(--color-primary)]'
                      : 'text-white/90 hover:text-white'
                  }`}
                >
                  {link.name}
                </Link>
              ))}

              {/* Theme Toggle */}
              <button
                onClick={cycleTheme}
                className={`ml-2 flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-medium transition-all duration-200 border ${
                  isScrolled
                    ? 'border-[var(--color-border)] text-[var(--color-text)] hover:border-[var(--color-primary)]'
                    : 'border-white/30 text-white hover:border-white/60'
                }`}
                title={`Current: ${themeLabel} mode`}
              >
                {themeIcon}
                <span className="hidden xl:inline">{themeLabel}</span>
              </button>

              {/* Login Button */}
              <Link
                href="/login"
                className="ml-3 px-5 py-2.5 bg-[var(--color-primary)] text-white rounded-full text-sm font-semibold hover:bg-[var(--color-primary-light)] transition-all duration-200 hover:shadow-lg hover:shadow-[var(--color-primary)]/25"
              >
                Login
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex lg:hidden items-center gap-2">
              <button
                onClick={cycleTheme}
                className={`p-2 rounded-full transition-colors ${
                  isScrolled ? 'text-[var(--color-text)]' : 'text-white'
                }`}
              >
                {themeIcon}
              </button>
              <button
                onClick={() => setIsMobileOpen(true)}
                className={`p-2 rounded-lg transition-colors ${
                  isScrolled ? 'text-[var(--color-text)]' : 'text-white'
                }`}
              >
                <HiMenu size={28} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-[60] lg:hidden"
              onClick={() => setIsMobileOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed top-0 right-0 bottom-0 w-80 bg-[var(--color-bg)] z-[70] lg:hidden shadow-2xl"
            >
              <div className="flex items-center justify-between p-5 border-b border-[var(--color-border)]">
                <span className="font-bold text-lg text-[var(--color-text)]">Menu</span>
                <button
                  onClick={() => setIsMobileOpen(false)}
                  className="p-2 rounded-lg hover:bg-[var(--color-bg-alt)] text-[var(--color-text)]"
                >
                  <HiX size={24} />
                </button>
              </div>
              <div className="flex flex-col p-5 gap-1">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setIsMobileOpen(false)}
                      className="block px-4 py-3 rounded-lg text-[var(--color-text)] hover:bg-[var(--color-primary)]/10 hover:text-[var(--color-primary)] font-medium transition-colors"
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                ))}
                <hr className="my-3 border-[var(--color-border)]" />
                <Link
                  href="/login"
                  onClick={() => setIsMobileOpen(false)}
                  className="block text-center px-4 py-3 bg-[var(--color-primary)] text-white rounded-full font-semibold hover:bg-[var(--color-primary-light)] transition-colors"
                >
                  Login / Register
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
