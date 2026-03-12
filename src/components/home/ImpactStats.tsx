'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { impactStats } from '@/data/placeholder';
import { HiOutlineGlobe, HiOutlineHeart, HiOutlineUserGroup, HiOutlineCurrencyRupee } from 'react-icons/hi';
import { PiTree, PiMegaphone } from 'react-icons/pi';

const iconMap: Record<string, React.ReactNode> = {
  village: <HiOutlineGlobe size={32} />,
  tree: <PiTree size={32} />,
  volunteer: <HiOutlineUserGroup size={32} />,
  heart: <HiOutlineHeart size={32} />,
  campaign: <PiMegaphone size={32} />,
  donation: <HiOutlineCurrencyRupee size={32} />,
};

function AnimatedCounter({ target, suffix, inView }: { target: number; suffix: string; inView: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  const formatNumber = (n: number) => {
    if (n >= 1000) return (n / 1000).toFixed(n % 1000 === 0 ? 0 : 1) + 'K';
    return n.toLocaleString();
  };

  return (
    <span className="text-4xl sm:text-5xl font-bold text-white" style={{ fontFamily: 'var(--font-heading)' }}>
      {formatNumber(count)}{suffix}
    </span>
  );
}

export default function ImpactStats() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="relative py-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary-dark)] via-[var(--color-primary)] to-[var(--color-accent)]" />
      <div className="absolute inset-0 bg-[url('/images/hero/nature.png')] bg-cover bg-center opacity-10" />
      <div className="absolute inset-0 bg-black/30" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="text-white/70 font-semibold text-sm uppercase tracking-wider">
            Our Impact
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2" style={{ fontFamily: 'var(--font-heading)' }}>
            Numbers That Speak for Themselves
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {impactStats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="text-center p-5 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 hover:bg-white/15 transition-colors"
            >
              <div className="text-white/80 flex justify-center mb-3">
                {iconMap[stat.icon] || <HiOutlineGlobe size={32} />}
              </div>
              <AnimatedCounter target={stat.value} suffix={stat.suffix} inView={isInView} />
              <p className="text-white/70 text-sm mt-2 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
