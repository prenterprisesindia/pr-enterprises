import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play, Sprout } from 'lucide-react';
import { Link } from '../lib/router';

interface HeroCampaignSlide {
  id: string;
  shortLabel: string;
  label: string;
  belt: string;
  image: string;
  alt: string;
}

const slides: HeroCampaignSlide[] = [
  {
    id: 'grapes',
    shortLabel: 'Grapes',
    label: 'Green Grapes & Vineyards',
    belt: 'Nashik & Sangli, Maharashtra',
    image: '/images/hero-vineyard.jpg',
    alt: 'Fresh green grapes in a sunlit Indian vineyard at golden hour',
  },
  {
    id: 'pomegranates',
    shortLabel: 'Pomegranates',
    label: 'Pomegranates & Orchards',
    belt: 'Maharashtra Orchard Belts',
    image: '/images/hero-pomegranate.jpg',
    alt: 'Ruby-red fresh Indian pomegranates growing in a sunlit orchard',
  },
  {
    id: 'onions',
    shortLabel: 'Red Onions',
    label: 'Red Onions & Harvest Fields',
    belt: 'Nashik & Manmad Hubs',
    image: '/images/hero-onions.jpg',
    alt: 'Freshly harvested glossy red Indian onions in sunlit wooden crates',
  },
  {
    id: 'turmeric',
    shortLabel: 'Turmeric',
    label: 'Turmeric Cultivation & Harvest',
    belt: 'Sangli Spice Belt',
    image: '/images/hero-turmeric.jpg',
    alt: 'Freshly harvested golden Indian turmeric beside a green turmeric field',
  },
  {
    id: 'chillies',
    shortLabel: 'Green Chillies',
    label: 'Indian Green Chillies',
    belt: 'Maharashtra Growing Zones',
    image: '/images/hero-chillies.jpg',
    alt: 'Fresh glossy Indian green chillies (hari mirch) harvested in woven baskets at golden hour',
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
      className="relative w-full min-h-[580px] sm:min-h-[620px] lg:min-h-[660px] overflow-hidden bg-[#FFFFFF] flex"
    >
      {/* Full-Bleed Right-Weighted Sunlit Photography */}
      <div className="absolute inset-0 lg:left-[16%]">
        {slides.map((slide, idx) => {
          const isActive = idx === active;
          return (
            <motion.div
              key={slide.id}
              aria-hidden={!isActive}
              initial={false}
              animate={{
                opacity: isActive ? 1 : 0,
                scale: isActive ? 1.04 : 1.0,
              }}
              transition={{
                opacity: { duration: 1.1, ease: [0.22, 1, 0.36, 1] },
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

      {/* Organic Reference Warm-White Left Fade */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-0 z-[2] pointer-events-none"
        style={{
          background:
            'linear-gradient(90deg, #FFFFFF 0%, #FFFFFF 22%, rgba(255,255,255,0.92) 34%, rgba(255,255,255,0.58) 46%, rgba(255,255,255,0.10) 60%, rgba(255,255,255,0) 72%)',
        }}
      />
      <div
        aria-hidden="true"
        className="lg:hidden absolute inset-0 z-[2] pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(255,255,255,0.96) 0%, rgba(255,255,255,0.85) 52%, rgba(255,255,255,0.25) 100%)',
        }}
      />

      {/* Foreground Content + Organic Frosted Bottom Cards */}
      <div className="relative z-10 mx-auto max-w-[1360px] w-full px-5 sm:px-8 lg:px-10 flex flex-col justify-between gap-10 py-10 sm:py-14 lg:py-14">
        <div className="my-auto max-w-[540px]">
          <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#2D4722] mb-4">
            <span className="h-1.5 w-5 bg-[#C51E28] inline-block" />
            India · Agricultural Exports
          </p>

          <h1 className="font-display font-bold text-[#2D4722] text-[40px] sm:text-[54px] lg:text-[62px] leading-[1.03] tracking-[-0.025em]">
            GROWN IN INDIA.
            <br />
            READY FOR
            <br />
            THE WORLD.
          </h1>

          <p className="mt-4 sm:mt-5 text-[15.5px] sm:text-[17px] leading-[1.55] text-[#525852] max-w-[420px]">
            Export-grade Indian grapes, pomegranates, red onions, turmeric, and
            green chillies — sourced with care for global B2B trade.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Link
              to="/quote"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#2D4722] px-6 py-3.5 text-[13.5px] font-semibold text-white hover:bg-[#142D20] transition-colors shadow-sm group"
            >
              <span>Request a Quote</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous slide"
                className="h-9 w-9 rounded-full border border-[#2D4722]/20 bg-white/90 text-[#2D4722] hover:bg-[#2D4722] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next slide"
                className="h-9 w-9 rounded-full border border-[#2D4722]/20 bg-white/90 text-[#2D4722] hover:bg-[#2D4722] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
                className="h-9 w-9 rounded-full border border-[#2D4722]/20 bg-white/90 text-[#2D4722] hover:bg-[#2D4722] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Floating Frosted Glass Cards (Matching Organic Reference) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          {/* Left Frosted Card */}
          <div className="inline-flex items-center gap-3.5 rounded-2xl bg-white/90 backdrop-blur-md border border-[#2D4722]/10 px-4 py-3 shadow-sm max-w-[340px]">
            <span className="h-10 w-10 rounded-xl bg-[#E4EBDD] text-[#2D4722] flex items-center justify-center shrink-0">
              <Sprout className="w-5 h-5" />
            </span>
            <div>
              <p className="text-[12.5px] font-bold text-[#111111]">
                Direct Maharashtra Sourcing
              </p>
              <p className="text-[11.5px] text-[#525852] leading-snug">
                Nashik, Sangli &amp; Manmad agricultural belts
              </p>
            </div>
          </div>

          {/* Right Frosted Card with Thumbnail & Arrow */}
          <Link
            to="/export-solutions"
            className="inline-flex items-center justify-between gap-4 rounded-2xl bg-white/92 backdrop-blur-md border border-[#2D4722]/10 p-2.5 pr-4 shadow-sm hover:border-[#2D4722]/35 transition-all group max-w-[400px]"
          >
            <div className="flex items-center gap-3.5">
              <img
                src="/images/hero-onions.jpg"
                alt="Full export cycle from origin to packaging"
                className="h-14 w-20 rounded-xl object-cover shrink-0"
              />
              <div>
                <p className="text-[12.5px] font-bold text-[#111111] leading-snug">
                  Full export cycle —
                  <br />
                  from farm to packaging
                </p>
                <p className="text-[11px] font-semibold text-[#2D4722] mt-0.5">
                  0{active + 1} / 0{slides.length} · {slides[active].shortLabel}
                </p>
              </div>
            </div>
            <span className="h-9 w-9 rounded-full border border-[#2D4722]/20 text-[#2D4722] group-hover:bg-[#2D4722] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
              <ArrowRight className="w-4 h-4" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
};
