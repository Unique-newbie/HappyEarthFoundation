'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { allCampaigns } from '@/data/placeholder';
import { HiOutlineCalendar, HiOutlineArrowRight, HiOutlineFilter } from 'react-icons/hi';

const categories = ['All', 'Environment', 'Education', 'Healthcare', 'Social Welfare'];

export default function CampaignsPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const perPage = 6;

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return allCampaigns;
    return allCampaigns.filter((c) => c.category === activeCategory);
  }, [activeCategory]);

  const totalPages = Math.ceil(filtered.length / perPage);
  const paginated = filtered.slice((currentPage - 1) * perPage, currentPage * perPage);

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary-dark)] via-[var(--color-primary)] to-[var(--color-accent)]" />
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
            Our Campaigns
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-lg text-white/80 max-w-2xl mx-auto">
            Explore all our initiatives making real change across communities in India.
          </motion.p>
        </div>
      </section>

      {/* Filters & Grid */}
      <section className="section-padding bg-[var(--color-bg)]">
        <div className="max-w-7xl mx-auto">
          {/* Category Filters */}
          <div className="flex flex-wrap items-center gap-3 mb-10">
            <HiOutlineFilter size={20} className="text-[var(--color-text-muted)]" />
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => { setActiveCategory(cat); setCurrentPage(1); }}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeCategory === cat
                    ? 'bg-[var(--color-primary)] text-white shadow-md'
                    : 'bg-[var(--color-bg-alt)] text-[var(--color-text-secondary)] border border-[var(--color-border)] hover:border-[var(--color-primary)]/30'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Results count */}
          <p className="text-sm text-[var(--color-text-muted)] mb-6">
            Showing {filtered.length} campaign{filtered.length !== 1 ? 's' : ''}
          </p>

          {/* Campaign Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {paginated.map((campaign, i) => {
                const formattedDate = new Date(campaign.date).toLocaleDateString('en-IN', {
                  day: 'numeric', month: 'long', year: 'numeric',
                });
                return (
                  <motion.article
                    key={campaign.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ delay: i * 0.08, duration: 0.3 }}
                    className="group bg-[var(--color-bg-card)] rounded-2xl border border-[var(--color-border)] overflow-hidden hover:shadow-2xl hover:shadow-[var(--color-primary)]/10 hover:-translate-y-2 transition-all duration-300"
                  >
                    <div className="relative h-52 overflow-hidden">
                      <Image src={campaign.image} alt={campaign.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="(max-width: 768px) 100vw, 33vw" />
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 bg-[var(--color-primary)] text-white text-xs font-semibold rounded-full">{campaign.category}</span>
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-2 text-[var(--color-text-muted)] text-sm mb-3">
                        <HiOutlineCalendar size={14} />
                        <time>{formattedDate}</time>
                        <span className="mx-1">·</span>
                        <span>{campaign.location}</span>
                      </div>
                      <h3 className="text-xl font-bold text-[var(--color-text)] mb-2 group-hover:text-[var(--color-primary)] transition-colors" style={{ fontFamily: 'var(--font-heading)' }}>
                        {campaign.title}
                      </h3>
                      <p className="text-[var(--color-text-secondary)] text-sm leading-relaxed mb-4 line-clamp-3">{campaign.summary}</p>
                      <Link href={`/campaigns/${campaign.slug}`} className="inline-flex items-center gap-2 text-[var(--color-primary)] font-semibold text-sm hover:gap-3 transition-all duration-200">
                        Read More <HiOutlineArrowRight />
                      </Link>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-2 mt-12">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`w-10 h-10 rounded-full text-sm font-medium transition-all ${
                    currentPage === page
                      ? 'bg-[var(--color-primary)] text-white'
                      : 'bg-[var(--color-bg-alt)] text-[var(--color-text-secondary)] hover:bg-[var(--color-primary)]/10'
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
