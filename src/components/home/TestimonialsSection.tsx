'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { FaQuoteLeft } from 'react-icons/fa';

const testimonials = [
  {
    id: 1,
    quote: 'Happy Earth Foundation transformed our village. The tree plantation drive brought life back to our barren lands, and now our children play under the shade of young trees.',
    name: 'Ramesh Yadav',
    location: 'Uttarakhand',
    role: 'Village Elder',
  },
  {
    id: 2,
    quote: 'Thanks to the education program, my daughter is now the first in our family to attend school. Happy Earth gave us hope when we had none.',
    name: 'Sunita Devi',
    location: 'Rajasthan',
    role: 'Parent',
  },
  {
    id: 3,
    quote: 'The healthcare camp detected my mother\'s condition early. The team saved her life. We are forever grateful to all the volunteers.',
    name: 'Amit Prasad',
    location: 'Bihar',
    role: 'Community Member',
  },
];

export default function TestimonialsSection() {
  return (
    <section className="section-padding bg-[var(--color-bg)]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="text-[var(--color-primary)] font-semibold text-sm uppercase tracking-wider">
            Testimonials
          </span>
          <h2 className="section-title mt-2">
            Voices of <span className="gradient-text">Change</span>
          </h2>
          <p className="section-subtitle">
            Real stories from the communities we serve and the people whose lives have been touched by our work.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="relative bg-[var(--color-bg-card)] p-8 rounded-2xl border border-[var(--color-border)] hover:shadow-lg hover:border-[var(--color-primary)]/20 transition-all duration-300"
            >
              <FaQuoteLeft className="text-[var(--color-primary)]/20 mb-4" size={28} />
              <p className="text-[var(--color-text-secondary)] leading-relaxed mb-6 italic">
                &ldquo;{item.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[var(--color-primary)] flex items-center justify-center text-white font-bold text-sm">
                  {item.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <p className="font-semibold text-sm text-[var(--color-text)]">{item.name}</p>
                  <p className="text-xs text-[var(--color-text-muted)]">{item.role}, {item.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
