'use client';

import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { allCampaigns } from '@/data/placeholder';
import { useState } from 'react';
import { HiOutlineCalendar, HiOutlineLocationMarker, HiOutlineArrowLeft, HiX } from 'react-icons/hi';

function LightboxModal({ images, currentIndex, onClose, onNavigate }: {
  images: string[];
  currentIndex: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/90 z-[100] flex items-center justify-center"
      onClick={onClose}
    >
      <button onClick={onClose} className="absolute top-4 right-4 text-white/80 hover:text-white p-2 z-10">
        <HiX size={28} />
      </button>
      <button
        onClick={(e) => { e.stopPropagation(); onNavigate((currentIndex - 1 + images.length) % images.length); }}
        className="absolute left-4 text-white/80 hover:text-white p-3 text-3xl z-10"
      >‹</button>
      <button
        onClick={(e) => { e.stopPropagation(); onNavigate((currentIndex + 1) % images.length); }}
        className="absolute right-4 text-white/80 hover:text-white p-3 text-3xl z-10"
      >›</button>
      <div className="relative w-[90vw] h-[80vh] max-w-5xl" onClick={(e) => e.stopPropagation()}>
        <Image
          src={images[currentIndex]}
          alt={`Gallery image ${currentIndex + 1}`}
          fill
          className="object-contain"
          sizes="90vw"
        />
      </div>
      <div className="absolute bottom-4 text-white/60 text-sm">
        {currentIndex + 1} / {images.length}
      </div>
    </motion.div>
  );
}

export default function CampaignDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const campaign = allCampaigns.find((c) => c.slug === slug);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  if (!campaign) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-[var(--color-text)] mb-4">Campaign Not Found</h1>
          <Link href="/campaigns" className="text-[var(--color-primary)] hover:underline">← Back to Campaigns</Link>
        </div>
      </div>
    );
  }

  const formattedDate = new Date(campaign.date).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'long', year: 'numeric',
  });

  return (
    <div className="pt-20">
      {/* Hero Image */}
      <section className="relative h-[50vh] sm:h-[60vh] min-h-[400px]">
        <Image src={campaign.image} alt={campaign.title} fill className="object-cover" priority sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8 sm:p-12">
          <div className="max-w-4xl mx-auto">
            <Link href="/campaigns" className="inline-flex items-center gap-2 text-white/70 hover:text-white text-sm mb-4 transition-colors">
              <HiOutlineArrowLeft /> Back to Campaigns
            </Link>
            <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              className="inline-block px-3 py-1 bg-[var(--color-primary)] text-white text-xs font-semibold rounded-full mb-3">
              {campaign.category}
            </motion.span>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
              {campaign.title}
            </motion.h1>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
              className="flex flex-wrap items-center gap-4 text-white/70 text-sm">
              <span className="flex items-center gap-1.5"><HiOutlineCalendar /> {formattedDate}</span>
              <span className="flex items-center gap-1.5"><HiOutlineLocationMarker /> {campaign.location}</span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding bg-[var(--color-bg)]">
        <div className="max-w-4xl mx-auto">
          {/* Description */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="prose max-w-none">
            {campaign.description.split('\n\n').map((para, i) => (
              <p key={i} className="text-[var(--color-text-secondary)] leading-relaxed mb-5">{para}</p>
            ))}
          </motion.div>

          {/* Impact Stats */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="mt-12 p-8 rounded-2xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-dark)]">
            <h2 className="text-2xl font-bold text-white mb-6 text-center" style={{ fontFamily: 'var(--font-heading)' }}>
              Campaign Impact
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { label: 'Villages Reached', value: campaign.impact.villagesReached },
                { label: 'Volunteers Involved', value: campaign.impact.volunteersInvolved },
                { label: 'Donations Collected', value: campaign.impact.donationsCollected },
                { label: 'Supplies Distributed', value: campaign.impact.suppliesDistributed },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-white">{stat.value}</div>
                  <div className="text-white/70 text-sm mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Photo Gallery */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-12">
            <h2 className="text-2xl font-bold text-[var(--color-text)] mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
              Photo Gallery
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {campaign.gallery.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setLightboxIndex(i)}
                  className="relative aspect-square rounded-xl overflow-hidden group cursor-pointer"
                >
                  <Image src={img} alt={`Gallery ${i + 1}`} fill className="object-cover group-hover:scale-110 transition-transform duration-300" sizes="25vw" />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                    <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity text-2xl">🔍</span>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>

          {/* Back + CTA */}
          <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/campaigns" className="px-8 py-3 border-2 border-[var(--color-border)] text-[var(--color-text)] rounded-full font-semibold hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] transition-all text-center">
              ← All Campaigns
            </Link>
            <Link href="/donate" className="px-8 py-3 bg-[var(--color-primary)] text-white rounded-full font-semibold hover:bg-[var(--color-primary-light)] transition-all text-center">
              Support This Cause
            </Link>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <LightboxModal
          images={campaign.gallery}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={(i) => setLightboxIndex(i)}
        />
      )}
    </div>
  );
}
