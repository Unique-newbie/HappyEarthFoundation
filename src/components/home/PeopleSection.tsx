'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { teamMembers, volunteers } from '@/data/placeholder';

function InitialsAvatar({ name, className }: { name: string; className?: string }) {
  const initials = name.split(' ').map((n) => n[0]).join('').toUpperCase();
  const colors = [
    'bg-emerald-500', 'bg-blue-500', 'bg-amber-500', 'bg-rose-500',
    'bg-purple-500', 'bg-teal-500', 'bg-indigo-500', 'bg-orange-500',
    'bg-cyan-500', 'bg-pink-500',
  ];
  const colorIndex = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) % colors.length;

  return (
    <div className={`${colors[colorIndex]} flex items-center justify-center text-white font-bold ${className}`}>
      {initials}
    </div>
  );
}

function TeamMemberCard({ member, index }: { member: typeof teamMembers[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="group bg-[var(--color-bg-card)] rounded-2xl border border-[var(--color-border)] overflow-hidden hover:shadow-xl hover:shadow-[var(--color-primary)]/10 hover:-translate-y-1 transition-all duration-300"
    >
      <div className="relative h-64 overflow-hidden">
        <InitialsAvatar name={member.name} className="w-full h-full text-5xl" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      <div className="p-5 text-center">
        <h3 className="font-bold text-lg text-[var(--color-text)]">{member.name}</h3>
        <p className="text-[var(--color-primary)] text-sm font-semibold mt-1">{member.role}</p>
        <p className="text-[var(--color-text-secondary)] text-sm mt-3 leading-relaxed">{member.bio}</p>
      </div>
    </motion.div>
  );
}

function VolunteerCard({ volunteer, index }: { volunteer: typeof volunteers[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06, duration: 0.4 }}
      className="group flex items-center gap-4 p-4 bg-[var(--color-bg-card)] rounded-xl border border-[var(--color-border)] hover:border-[var(--color-primary)]/30 hover:shadow-md transition-all duration-200"
    >
      <InitialsAvatar name={volunteer.name} className="w-12 h-12 rounded-full flex-shrink-0 text-sm" />
      <div>
        <h4 className="font-semibold text-sm text-[var(--color-text)]">{volunteer.name}</h4>
        <p className="text-xs text-[var(--color-text-muted)]">{volunteer.contribution}</p>
      </div>
    </motion.div>
  );
}

export default function PeopleSection() {
  return (
    <section className="section-padding bg-[var(--color-bg-alt)]" id="people">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="text-[var(--color-primary)] font-semibold text-sm uppercase tracking-wider">
            Our People
          </span>
          <h2 className="section-title mt-2">
            Meet the <span className="gradient-text">Change Makers</span>
          </h2>
          <p className="section-subtitle">
            The passionate individuals behind every campaign, every tree planted, and every life touched.
          </p>
        </motion.div>

        {/* Founders / Team */}
        <div className="mb-16">
          <motion.h3
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-xl font-bold text-[var(--color-text)] mb-8 flex items-center gap-3"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            <span className="w-8 h-0.5 bg-[var(--color-primary)]" />
            Our Leadership
          </motion.h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, i) => (
              <TeamMemberCard key={member.id} member={member} index={i} />
            ))}
          </div>
        </div>

        {/* Volunteers */}
        <div>
          <motion.h3
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-xl font-bold text-[var(--color-text)] mb-8 flex items-center gap-3"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            <span className="w-8 h-0.5 bg-[var(--color-accent)]" />
            Our Volunteers
          </motion.h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {volunteers.map((vol, i) => (
              <VolunteerCard key={vol.id} volunteer={vol} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
