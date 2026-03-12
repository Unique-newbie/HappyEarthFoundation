'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { useState } from 'react';
import { HiX } from 'react-icons/hi';

const galleryImages = [
  { src: '/images/hero/nature.png', title: 'Reforestation Drive - Uttarakhand', category: 'Environment' },
  { src: '/images/hero/education.png', title: 'Community Learning Center - Rajasthan', category: 'Education' },
  { src: '/images/hero/healthcare.png', title: 'Mobile Health Camp - Jharkhand', category: 'Healthcare' },
  { src: '/images/hero/distribution.png', title: 'Winter Relief Distribution - Bihar', category: 'Social Welfare' },
  { src: '/images/campaigns/environment.png', title: 'Clean River Campaign - Delhi', category: 'Environment' },
  { src: '/images/about/about.png', title: 'Women Empowerment Workshop', category: 'Social Welfare' },
  { src: '/images/hero/nature.png', title: 'Tree Planting Ceremony', category: 'Environment' },
  { src: '/images/hero/healthcare.png', title: 'Rural Health Checkup', category: 'Healthcare' },
  { src: '/images/campaigns/environment.png', title: 'Wetland Conservation Project', category: 'Environment' },
  { src: '/images/hero/education.png', title: 'Digital Literacy Workshop', category: 'Education' },
  { src: '/images/hero/distribution.png', title: 'Food Distribution Drive', category: 'Social Welfare' },
  { src: '/images/about/about.png', title: 'Community Skill Development', category: 'Social Welfare' },
];

const categories = ['All', 'Environment', 'Education', 'Healthcare', 'Social Welfare'];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = activeCategory === 'All' ? galleryImages : galleryImages.filter((img) => img.category === activeCategory);

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary-dark)] via-[var(--color-primary)] to-[var(--color-accent)]" />
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
            Photo Gallery
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-lg text-white/80 max-w-2xl mx-auto">
            A visual journey through our campaigns, events, and the communities we serve.
          </motion.p>
        </div>
      </section>

      {/* Gallery */}
      <section className="section-padding bg-[var(--color-bg)]">
        <div className="max-w-7xl mx-auto">
          {/* Filters */}
          <div className="flex flex-wrap gap-3 mb-10 justify-center">
            {categories.map((cat) => (
              <button key={cat} onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeCategory === cat
                    ? 'bg-[var(--color-primary)] text-white shadow-md'
                    : 'bg-[var(--color-bg-alt)] text-[var(--color-text-secondary)] border border-[var(--color-border)] hover:border-[var(--color-primary)]/30'
                }`}>
                {cat}
              </button>
            ))}
          </div>

          {/* Masonry Grid */}
          <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4">
            <AnimatePresence mode="popLayout">
              {filtered.map((img, i) => (
                <motion.div key={`${img.src}-${img.title}`} layout initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: i * 0.05 }}
                  className="break-inside-avoid mb-4">
                  <button onClick={() => setLightboxIndex(i)}
                    className="group relative w-full overflow-hidden rounded-xl cursor-pointer block">
                    <div className={`relative ${i % 3 === 0 ? 'aspect-[3/4]' : i % 3 === 1 ? 'aspect-square' : 'aspect-[4/3]'}`}>
                      <Image src={img.src} alt={img.title} fill className="object-cover group-hover:scale-110 transition-transform duration-500" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                      <div>
                        <span className="text-xs text-white/80 bg-white/20 px-2 py-0.5 rounded-full">{img.category}</span>
                        <h3 className="text-white text-sm font-semibold mt-1">{img.title}</h3>
                      </div>
                    </div>
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-[100] flex items-center justify-center" onClick={() => setLightboxIndex(null)}>
            <button onClick={() => setLightboxIndex(null)} className="absolute top-4 right-4 text-white/80 hover:text-white p-2 z-10">
              <HiX size={28} />
            </button>
            <button onClick={(e) => { e.stopPropagation(); setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length); }}
              className="absolute left-4 text-white/80 hover:text-white p-3 text-4xl z-10">‹</button>
            <button onClick={(e) => { e.stopPropagation(); setLightboxIndex((lightboxIndex + 1) % filtered.length); }}
              className="absolute right-4 text-white/80 hover:text-white p-3 text-4xl z-10">›</button>
            <div className="relative w-[90vw] h-[80vh] max-w-5xl" onClick={(e) => e.stopPropagation()}>
              <Image src={filtered[lightboxIndex].src} alt={filtered[lightboxIndex].title} fill className="object-contain" sizes="90vw" />
            </div>
            <div className="absolute bottom-6 text-center">
              <p className="text-white text-sm font-semibold">{filtered[lightboxIndex].title}</p>
              <p className="text-white/50 text-xs mt-1">{lightboxIndex + 1} / {filtered.length}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
