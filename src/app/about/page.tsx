'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { teamMembers, volunteers } from '@/data/placeholder';
import { HiOutlineGlobe, HiOutlineEye, HiOutlineLightningBolt, HiOutlineHeart, HiOutlineAcademicCap, HiOutlineShieldCheck } from 'react-icons/hi';

const timeline = [
  { year: '2010', title: 'Foundation Established', desc: 'Happy Earth Foundation was founded with a vision to create lasting social and environmental impact.' },
  { year: '2013', title: 'First 100 Villages', desc: 'Reached our first milestone of 100 villages served across 5 Indian states.' },
  { year: '2016', title: 'Education Program Launch', desc: 'Launched the Rural Literacy Mission, opening community learning centers in remote areas.' },
  { year: '2019', title: 'Healthcare Expansion', desc: 'Introduced Mobile Health Clinics serving tribal communities with zero healthcare access.' },
  { year: '2022', title: '50,000 Trees Planted', desc: 'Achieved a major environmental milestone with our ongoing reforestation programs.' },
  { year: '2025', title: '100K Lives Impacted', desc: 'Surpassed 100,000 lives directly impacted through all our initiatives combined.' },
];

const values = [
  { icon: <HiOutlineHeart size={28} />, title: 'Compassion', desc: 'We lead with empathy, ensuring every initiative is driven by genuine care for communities.' },
  { icon: <HiOutlineShieldCheck size={28} />, title: 'Transparency', desc: 'Every donation, every project — fully accountable. We believe trust is earned through openness.' },
  { icon: <HiOutlineGlobe size={28} />, title: 'Sustainability', desc: 'Our programs are designed for long-term impact that continues growing even after we leave.' },
  { icon: <HiOutlineAcademicCap size={28} />, title: 'Empowerment', desc: 'We don\'t just give — we equip communities with tools and knowledge to help themselves.' },
];

function InitialsAvatar({ name, className }: { name: string; className?: string }) {
  const initials = name.split(' ').map((n) => n[0]).join('').toUpperCase();
  const colors = ['bg-emerald-500', 'bg-blue-500', 'bg-amber-500', 'bg-rose-500', 'bg-purple-500', 'bg-teal-500'];
  const colorIndex = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) % colors.length;
  return (
    <div className={`${colors[colorIndex]} flex items-center justify-center text-white font-bold ${className}`}>
      {initials}
    </div>
  );
}

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Hero Banner */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary-dark)] via-[var(--color-primary)] to-[var(--color-accent)]" />
        <div className="absolute inset-0 bg-[url('/images/about/about.png')] bg-cover bg-center opacity-15" />
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
            About Happy Earth Foundation
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-lg text-white/80 max-w-2xl mx-auto">
            Dedicated to building a world where every community thrives in harmony with nature.
          </motion.p>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding bg-[var(--color-bg)]">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
              <Image src="/images/about/about.png" alt="Our Story" fill className="object-cover" sizes="50vw" />
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <span className="text-[var(--color-primary)] font-semibold text-sm uppercase tracking-wider">Our Story</span>
            <h2 className="text-3xl font-bold text-[var(--color-text)] mt-2 mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
              From a Small Idea to a <span className="gradient-text">Movement</span>
            </h2>
            <div className="space-y-4 text-[var(--color-text-secondary)] leading-relaxed">
              <p>Happy Earth Foundation was born in 2010 from a simple idea: that ordinary people, working together, can create extraordinary change. Our founder, Aarav Sharma, witnessed firsthand the devastating effects of deforestation in his home village in Uttarakhand. That experience ignited a lifelong commitment to environmental conservation.</p>
              <p>What began as weekend tree-planting drives with a handful of friends has grown into a multi-focus NGO serving over 250 villages across India. Today, we work across four core areas: nature conservation, community education, healthcare access, and social welfare.</p>
              <p>Our approach is rooted in community partnership. We don&apos;t impose solutions — we listen, learn, and co-create programs that address real needs. This philosophy has earned us the trust of thousands of families and the dedication of over 1,200 volunteers.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-[var(--color-bg-alt)]">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
            <span className="text-[var(--color-primary)] font-semibold text-sm uppercase tracking-wider">Our Values</span>
            <h2 className="section-title mt-2">What We <span className="gradient-text">Stand For</span></h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <motion.div key={v.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="bg-[var(--color-bg-card)] p-6 rounded-2xl border border-[var(--color-border)] text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-[var(--color-primary)]/10 text-[var(--color-primary)] flex items-center justify-center">{v.icon}</div>
                <h3 className="font-bold text-[var(--color-text)] mb-2">{v.title}</h3>
                <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-[var(--color-bg)]">
        <div className="max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
            <span className="text-[var(--color-primary)] font-semibold text-sm uppercase tracking-wider">Our Journey</span>
            <h2 className="section-title mt-2">Milestones Along <span className="gradient-text">the Way</span></h2>
          </motion.div>
          <div className="relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-[var(--color-border)]" />
            {timeline.map((item, i) => (
              <motion.div key={item.year} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className={`relative flex items-start gap-6 mb-10 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                <div className="hidden md:block md:w-1/2" />
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[var(--color-primary)] border-4 border-[var(--color-bg)] z-10" />
                <div className="ml-10 md:ml-0 md:w-1/2 bg-[var(--color-bg-card)] p-5 rounded-xl border border-[var(--color-border)] shadow-sm">
                  <span className="text-[var(--color-primary)] font-bold text-sm">{item.year}</span>
                  <h3 className="font-bold text-[var(--color-text)] mt-1">{item.title}</h3>
                  <p className="text-sm text-[var(--color-text-secondary)] mt-2">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding bg-[var(--color-bg-alt)]">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
            <span className="text-[var(--color-primary)] font-semibold text-sm uppercase tracking-wider">Our Team</span>
            <h2 className="section-title mt-2">The People <span className="gradient-text">Behind the Mission</span></h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((m, i) => (
              <motion.div key={m.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="bg-[var(--color-bg-card)] rounded-2xl border border-[var(--color-border)] overflow-hidden hover:shadow-lg transition-all">
                <InitialsAvatar name={m.name} className="w-full h-48 text-4xl" />
                <div className="p-5 text-center">
                  <h3 className="font-bold text-[var(--color-text)]">{m.name}</h3>
                  <p className="text-[var(--color-primary)] text-sm font-semibold mt-1">{m.role}</p>
                  <p className="text-[var(--color-text-secondary)] text-sm mt-2">{m.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-[var(--color-bg)]">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl font-bold text-[var(--color-text)] mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
              Ready to Make a Difference?
            </h2>
            <p className="text-[var(--color-text-secondary)] mb-8">Join us in our mission to build a happier, greener, and more equitable world.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/volunteer" className="px-8 py-3.5 bg-[var(--color-primary)] text-white rounded-full font-semibold hover:bg-[var(--color-primary-light)] transition-all">
                Become a Volunteer
              </Link>
              <Link href="/donate" className="px-8 py-3.5 border-2 border-[var(--color-primary)] text-[var(--color-primary)] rounded-full font-semibold hover:bg-[var(--color-primary)] hover:text-white transition-all">
                Donate Now
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
