'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { recentCampaigns } from '@/data/placeholder';
import { HiOutlineCalendar, HiOutlineArrowRight } from 'react-icons/hi';

function CampaignCard({
  campaign,
  index,
}: {
  campaign: typeof recentCampaigns[0];
  index: number;
}) {
  const formattedDate = new Date(campaign.date).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15, duration: 0.6 }}
      className="group bg-[var(--color-bg-card)] rounded-2xl border border-[var(--color-border)] overflow-hidden hover:shadow-2xl hover:shadow-[var(--color-primary)]/10 hover:-translate-y-2 transition-all duration-300"
    >
      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <Image
          src={campaign.image}
          alt={campaign.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-[var(--color-primary)] text-white text-xs font-semibold rounded-full">
            {campaign.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-center gap-2 text-[var(--color-text-muted)] text-sm mb-3">
          <HiOutlineCalendar size={16} />
          <time>{formattedDate}</time>
        </div>
        <h3 className="text-xl font-bold text-[var(--color-text)] mb-3 group-hover:text-[var(--color-primary)] transition-colors" style={{ fontFamily: 'var(--font-heading)' }}>
          {campaign.title}
        </h3>
        <p className="text-[var(--color-text-secondary)] text-sm leading-relaxed mb-5 line-clamp-3">
          {campaign.summary}
        </p>
        <Link
          href={`/campaigns/${campaign.slug}`}
          className="inline-flex items-center gap-2 text-[var(--color-primary)] font-semibold text-sm hover:gap-3 transition-all duration-200"
        >
          Read More
          <HiOutlineArrowRight />
        </Link>
      </div>
    </motion.article>
  );
}

export default function RecentCampaigns() {
  return (
    <section className="section-padding bg-[var(--color-bg)]" id="campaigns">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="text-[var(--color-primary)] font-semibold text-sm uppercase tracking-wider">
            Our Work
          </span>
          <h2 className="section-title mt-2">
            Recent <span className="gradient-text">Campaigns</span>
          </h2>
          <p className="section-subtitle">
            Explore our latest initiatives making a real difference in communities across the country.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {recentCampaigns.map((campaign, i) => (
            <CampaignCard key={campaign.id} campaign={campaign} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="text-center mt-12"
        >
          <Link
            href="/campaigns"
            className="inline-flex items-center gap-2 px-8 py-3.5 border-2 border-[var(--color-primary)] text-[var(--color-primary)] rounded-full font-semibold hover:bg-[var(--color-primary)] hover:text-white transition-all duration-300 hover:-translate-y-0.5"
          >
            View All Campaigns
            <HiOutlineArrowRight />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
