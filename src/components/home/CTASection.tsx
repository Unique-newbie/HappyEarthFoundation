'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { HiOutlineHeart, HiOutlineUserGroup } from 'react-icons/hi';

export default function CTASection() {
  return (
    <section className="section-padding bg-[var(--color-bg)]">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Donate CTA */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-2xl p-8 sm:p-10 group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-dark)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(255,255,255,0.1),transparent_50%)]" />
            <div className="relative">
              <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <HiOutlineHeart className="text-white" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
                Make a Donation
              </h3>
              <p className="text-white/80 text-sm leading-relaxed mb-6">
                Your generous contribution helps us reach more communities, plant more trees, and change more lives. Every rupee counts.
              </p>
              <Link
                href="/donate"
                className="inline-flex items-center gap-2 px-7 py-3 bg-white text-[var(--color-primary)] rounded-full font-semibold hover:bg-white/90 transition-all duration-200 hover:shadow-lg text-sm"
              >
                Donate Now
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </motion.div>

          {/* Volunteer CTA */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-2xl p-8 sm:p-10 group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-accent)] to-[var(--color-accent-light)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(255,255,255,0.1),transparent_50%)]" />
            <div className="relative">
              <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <HiOutlineUserGroup className="text-white" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
                Become a Volunteer
              </h3>
              <p className="text-white/80 text-sm leading-relaxed mb-6">
                Join our family of 1,200+ volunteers. Share your skills, give your time, and help us build a better world together.
              </p>
              <Link
                href="/volunteer"
                className="inline-flex items-center gap-2 px-7 py-3 bg-white text-[var(--color-accent)] rounded-full font-semibold hover:bg-white/90 transition-all duration-200 hover:shadow-lg text-sm"
              >
                Join Us
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
