import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { Link } from '../lib/router';

interface HeroCampaignSlide {
  id: string;
  label: string;
  image: string;
  alt: string;
}

const slides: HeroCampaignSlide[] = [
  {
    id: 'grapes',
    label: 'Green Grapes & Vineyards',
    image: '/images/hero-vineyard.jpg',
    alt: 'Fresh green grapes in a sunlit Indian vineyard at golden hour',
  },
  {
    id: 'pomegranates',
    label: 'Pomegranates & Orchards',
    image: '/images/hero-pomegranate.jpg',
    alt: 'Ruby-red fresh Indian pomegranates growing in a sunlit orchard',
  },
  {
    id: 'onions',
    label: 'Red Onions & Harvest Fields',
    image: '/images/hero-onions.jpg',
    alt: 'Freshly harvested glossy red Indian onions in sunlit wooden crates',
  },
  {
    id: 'turmeric',
    label: 'Turmeric Cultivation & Harvest',
    image: '/images/hero-turmeric.jpg',
    alt: 'Freshly harvested golden Indian turmeric beside a green turmeric field',
  },
  {
    id: 'chillies',
    label: 'Indian Green Chillies',
    image: 'https://upload.wikimedia.org/wikipedia/commons/8/86/Green_chillies.jpg',
    alt: 'Fresh glossy Indian green chillies (hari mirch) for commercial export',
  },
];

const INTERVAL_MS = 5500;

export const CinematicHeroCarousel: React.FC = () => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => {
    setActive((prev) => (prev + 1) % slides.length);
  }, []);

  const prev = useCallback(() => {
    setActive((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(next, INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [paused, next]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') next();
    if (e.key === 'ArrowLeft') prev();
    if (e.key === ' ') {
      e.preventDefault();
      setPaused((p) => !p);
    }
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Grown in India. Ready for the World."
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="relative w-full h-[540px] sm:h-[600px] lg:h-[640px] overflow-hidden bg-[#FFFFFF]"
    >
      {/* Full-Bleed Right-Weighted Widescreen Photography */}
      <div className="absolute inset-0 lg:left-[18%]">
        {slides.map((slide, idx) => {
          const isActive = idx === active;
          return (
            <motion.div
              key={slide.id}
              aria-hidden={!isActive}
              initial={false}
              animate={{
                opacity: isActive ? 1 : 0,
                scale: isActive ? 1.045 : 1.0,
              }}
              transition={{
                opacity: { duration: 1.15, ease: [0.22, 1, 0.36, 1] },
                scale: { duration: isActive ? 6.0 : 0.8, ease: 'easeOut' },
              }}
              className={`absolute inset-0 ${isActive ? 'z-[1]' : 'z-0 pointer-events-none'}`}
            >
              <img
                src={slide.image}
                alt={slide.alt}
                loading={idx === 0 ? 'eager' : 'lazy'}
                decoding="async"
                className="w-full h-full object-cover object-center"
              />
            </motion.div>
          );
        })}
      </div>

      {/* Crisp Seamless Pure-White Fade Blend (Lets Golden-Hour Photography Shine) */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-0 z-[2] pointer-events-none"
        style={{
          background:
            'linear-gradient(90deg, #FFFFFF 0%, #FFFFFF 22%, rgba(255,255,255,0.92) 32%, rgba(255,255,255,0.62) 44%, rgba(255,255,255,0.12) 58%, rgba(255,255,255,0) 68%)',
        }}
      />
      {/* Mobile Clean White Top/Left Scrim */}
      <div
        aria-hidden="true"
        className="lg:hidden absolute inset-0 z-[2] pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(255,255,255,0.96) 0%, rgba(255,255,255,0.84) 50%, rgba(255,255,255,0.22) 100%)',
        }}
      />

      {/* FIXED Foreground Copy, CTAs & Minimal Controls */}
      <div className="relative z-10 mx-auto max-w-[1360px] h-full px-5 sm:px-8 lg:px-10 flex flex-col justify-between py-12 sm:py-16 lg:py-[70px]">
        <div className="my-auto max-w-[540px]">
          <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#142D20] mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C51E28]" />
            <span>India · Agricultural Exports</span>
          </p>

          <h1 className="font-display font-bold text-[#111111] text-[40px] sm:text-[52px] lg:text-[62px] leading-[1.03] tracking-[-0.03em]">
            Grown in India.
            <br />
            Ready for the World.
          </h1>

          <p className="mt-4 sm:mt-5 text-[16px] sm:text-[18.5px] leading-[1.55] text-[#111111]/75 font-medium max-w-[430px]">
            Fruits, vegetables and spices for global trade.
          </p>

          <div className="mt-7 sm:mt-8 flex flex-wrap items-center gap-5">
            <Link
              to="/quote"
              className="inline-flex items-center gap-2 rounded-md bg-[#142D20] px-6 py-3.5 text-[14px] font-semibold text-white hover:bg-[#0e2017] transition-colors group shadow-xs"
            >
              <span>Request a Quote</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>

            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 pb-1 border-b border-[#111111] text-[14px] font-semibold text-[#111111] hover:text-[#142D20] hover:border-[#C51E28] transition-colors group"
            >
              <span>Explore Products</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        {/* Bottom Control Rail: Progress Pills, Counter, Arrows, Pause + Active Crop Label */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-6">
          <div className="flex items-center gap-3">
            <div
              className="flex items-center gap-1.5 rounded-full bg-white/85 backdrop-blur-sm px-3 py-2 border border-[#111111]/10"
              role="tablist"
              aria-label="Choose campaign slide"
            >
              {slides.map((s, idx) => {
                const isActive = idx === active;
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Slide ${idx + 1}: ${s.label}`}
                    onClick={() => setActive(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'w-7 bg-[#C51E28]'
                        : 'w-2 bg-[#111111]/25 hover:bg-[#111111]/55'
                    }`}
                  />
                );
              })}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous slide"
                className="h-8 w-8 rounded-full border border-[#111111]/18 bg-white/85 backdrop-blur-sm text-[#111111] hover:border-[#142D20] hover:bg-[#142D20] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next slide"
                className="h-8 w-8 rounded-full border border-[#111111]/18 bg-white/85 backdrop-blur-sm text-[#111111] hover:border-[#142D20] hover:bg-[#142D20] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
                title={paused ? 'Play slideshow' : 'Pause slideshow'}
                className="h-8 w-8 rounded-full border border-[#111111]/18 bg-white/85 backdrop-blur-sm text-[#111111] hover:border-[#142D20] hover:bg-[#142D20] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              </button>
            </div>

            <span className="hidden sm:inline-block text-[12px] font-semibold text-[#111111]/70 tabular-nums pl-1">
              0{active + 1} / 0{slides.length}
            </span>
          </div>

          <span className="hidden md:inline-flex items-center gap-2 rounded-full bg-white/85 backdrop-blur-sm border border-[#111111]/10 px-3.5 py-1.5 text-[12px] font-semibold text-[#111111]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#142D20]" />
            {slides[active].label}
          </span>
        </div>
      </div>
    </section>
  );
};
