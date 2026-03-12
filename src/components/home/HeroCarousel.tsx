'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, EffectFade } from 'swiper/modules';
import { motion } from 'framer-motion';
import { heroSlides } from '@/data/placeholder';
import Image from 'next/image';
import Link from 'next/link';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

export default function HeroCarousel() {
  return (
    <section className="relative w-full h-screen min-h-[600px] max-h-[900px]">
      <Swiper
        modules={[Autoplay, Pagination, EffectFade]}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        effect="fade"
        loop
        className="w-full h-full"
      >
        {heroSlides.map((slide, index) => (
          <SwiperSlide key={slide.id}>
            {({ isActive }) => (
              <div className="relative w-full h-full">
                {/* Background Image */}
                <Image
                  src={slide.image}
                  alt={slide.title}
                  fill
                  className="object-cover"
                  priority={index === 0}
                  sizes="100vw"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/20" />

                {/* Content */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="max-w-4xl mx-auto px-6 text-center">
                    {isActive && (
                      <>
                        <motion.span
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.2, duration: 0.6 }}
                          className="inline-block px-4 py-1.5 mb-6 bg-white/15 backdrop-blur-sm rounded-full text-white/90 text-sm font-medium border border-white/20"
                        >
                          Happy Earth Foundation
                        </motion.span>

                        <motion.h1
                          initial={{ opacity: 0, y: 30 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.4, duration: 0.6 }}
                          className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-6 leading-tight"
                          style={{ fontFamily: 'var(--font-heading)' }}
                        >
                          {slide.title}
                        </motion.h1>

                        <motion.p
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.6, duration: 0.6 }}
                          className="text-lg sm:text-xl text-white/85 mb-8 max-w-2xl mx-auto leading-relaxed"
                        >
                          {slide.description}
                        </motion.p>

                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.8, duration: 0.6 }}
                          className="flex flex-col sm:flex-row gap-4 justify-center"
                        >
                          <Link
                            href={`/campaigns/${slide.slug}`}
                            className="px-8 py-3.5 bg-[var(--color-primary)] text-white rounded-full text-base font-semibold hover:bg-[var(--color-primary-light)] transition-all duration-300 hover:shadow-xl hover:shadow-[var(--color-primary)]/30 hover:-translate-y-0.5"
                          >
                            {slide.cta}
                          </Link>
                          <Link
                            href="/donate"
                            className="px-8 py-3.5 bg-white/15 backdrop-blur-sm text-white rounded-full text-base font-semibold border border-white/30 hover:bg-white/25 transition-all duration-300 hover:-translate-y-0.5"
                          >
                            Donate Now
                          </Link>
                        </motion.div>
                      </>
                    )}
                  </div>
                </div>

                {/* Bottom gradient fade */}
                <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[var(--color-bg)] to-transparent" />
              </div>
            )}
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-1.5"
        >
          <div className="w-1.5 h-1.5 rounded-full bg-white/80" />
        </motion.div>
      </div>
    </section>
  );
}
