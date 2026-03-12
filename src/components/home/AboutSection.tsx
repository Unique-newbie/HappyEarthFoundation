'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { HiOutlineGlobe, HiOutlineEye, HiOutlineLightningBolt } from 'react-icons/hi';

const features = [
  {
    icon: <HiOutlineGlobe size={28} />,
    title: 'Our Mission',
    text: 'To protect and restore our natural environment while empowering communities through education, healthcare, and sustainable development.',
  },
  {
    icon: <HiOutlineEye size={28} />,
    title: 'Our Vision',
    text: 'A world where every community thrives in harmony with nature, with equal access to education, healthcare, and social justice.',
  },
  {
    icon: <HiOutlineLightningBolt size={28} />,
    title: 'Our Impact',
    text: 'Over 100,000 lives impacted across 250+ villages through 85+ campaigns focused on conservation, education, and welfare.',
  },
];

export default function AboutSection() {
  return (
    <section className="section-padding bg-[var(--color-bg)]" id="about">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/images/about/about.png"
                alt="Happy Earth Foundation volunteers"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            {/* Floating stat card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="absolute -bottom-6 -right-4 sm:right-6 bg-[var(--color-primary)] text-white px-6 py-4 rounded-xl shadow-xl"
            >
              <div className="text-3xl font-bold">15+</div>
              <div className="text-sm text-white/80">Years of Impact</div>
            </motion.div>
            {/* Decorative element */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-4 border-[var(--color-primary)]/30 rounded-2xl -z-10" />
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-[var(--color-primary)] font-semibold text-sm uppercase tracking-wider">
              About Us
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[var(--color-text)] mt-2 mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
              Building a Better World,{' '}
              <span className="gradient-text">One Community at a Time</span>
            </h2>
            <p className="text-[var(--color-text-secondary)] leading-relaxed mb-8">
              Happy Earth Foundation is a grassroots NGO committed to creating lasting change through nature conservation, community education, accessible healthcare, and social welfare programs. Since 2010, we&apos;ve worked hand-in-hand with local communities to plant trees, educate children, provide medical aid, and distribute essential supplies to those in need.
            </p>

            <div className="space-y-5 mb-8">
              {features.map((feature, i) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * i, duration: 0.5 }}
                  className="flex items-start gap-4 p-4 rounded-xl bg-[var(--color-bg-alt)] border border-[var(--color-border)] hover:border-[var(--color-primary)]/30 transition-colors"
                >
                  <div className="w-12 h-12 rounded-lg bg-[var(--color-primary)]/10 text-[var(--color-primary)] flex items-center justify-center flex-shrink-0">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-[var(--color-text)] mb-1">{feature.title}</h3>
                    <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">{feature.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-7 py-3 bg-[var(--color-primary)] text-white rounded-full font-semibold hover:bg-[var(--color-primary-light)] transition-all duration-300 hover:shadow-lg hover:shadow-[var(--color-primary)]/25 hover:-translate-y-0.5"
            >
              Learn More
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
