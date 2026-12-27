import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { Link } from '../lib/router';

interface HeroCampaignSlide {
  id: string;
  label: string;
  image: string;
  alt: string;
  objectPosition?: string;
}

const slides: HeroCampaignSlide[] = [
  {
    id: 'grapes',
    label: 'Green grapes and vineyards',
    image: '/images/hero-vineyard.jpg',
    alt: 'Fresh green grapes in a sunlit Indian vineyard at golden hour',
    objectPosition: 'right center',
  },
  {
    id: 'pomegranates',
    label: 'Pomegranates and orchards',
    image: '/images/prod-pomegranates.jpg',
    alt: 'Ruby-red fresh Indian pomegranates prepared for global export',
    objectPosition: 'center center',
  },
  {
    id: 'onions',
    label: 'Red onions and agricultural fields',
    image: '/images/prod-onions.jpg',
    alt: 'Glossy deep-red Indian onions for commercial bulk supply',
    objectPosition: 'center center',
  },
  {
    id: 'turmeric',
    label: 'Turmeric and cultivation',
    image: '/images/prod-turmeric.jpg',
    alt: 'Fresh golden Indian turmeric rhizomes',
    objectPosition: 'center center',
  },
  {
    id: 'chillies',
    label: 'Green chillies and farms',
    image: '/images/prod-chillies.jpg',
    alt: 'Fresh glossy Indian green chillies for global trade',
    objectPosition: 'center center',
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
      className="relative w-full h-[500px] sm:h-[560px] lg:h-[600px] overflow-hidden bg-[#FFFFFF]"
    >
      {/* Right-Anchored Full-Bleed Background Carousel (Pre-mounted for zero-flash crossfade) */}
      <div className="absolute inset-0 lg:left-[26%]">
        {slides.map((slide, idx) => {
          const isActive = idx === active;
          return (
            <motion.div
              key={slide.id}
              aria-hidden={!isActive}
              initial={false}
              animate={{
                opacity: isActive ? 1 : 0,
                scale: isActive ? 1.05 : 1.0,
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
                className="w-full h-full object-cover"
                style={{ objectPosition: slide.objectPosition || 'center center' }}
              />
            </motion.div>
          );
        })}
      </div>

      {/* Seamless Pure-White Fade Blend (Left Side into Vibrant Right Photography) */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-0 z-[2] pointer-events-none"
        style={{
          background:
            'linear-gradient(90deg, #FFFFFF 0%, #FFFFFF 28%, rgba(255,255,255,0.94) 37%, rgba(255,255,255,0.68) 47%, rgba(255,255,255,0.18) 60%, rgba(255,255,255,0) 72%)',
        }}
      />
      {/* Mobile Clean White Top/Left Scrim so Headline Stays Crisp */}
      <div
        aria-hidden="true"
        className="lg:hidden absolute inset-0 z-[2] pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(255,255,255,0.94) 0%, rgba(255,255,255,0.82) 52%, rgba(255,255,255,0.28) 100%)',
        }}
      />

      {/* FIXED Foreground Copy, CTAs & Minimal Controls */}
      <div className="relative z-10 mx-auto max-w-[1360px] h-full px-5 sm:px-8 lg:px-10 flex flex-col justify-between py-12 sm:py-16 lg:py-[72px]">
        <div className="my-auto max-w-[540px]">
          <h1 className="font-display font-bold text-[#111111] text-[38px] sm:text-[50px] lg:text-[58px] leading-[1.06] tracking-[-0.03em]">
            Grown in India.
            <br />
            Ready for the World.
          </h1>

          <p className="mt-4 text-[16px] sm:text-[18.5px] leading-[1.55] text-[#111111]/72 font-medium max-w-[440px]">
            Fruits, vegetables and spices for global trade.
          </p>

          <div className="mt-7 sm:mt-8 flex flex-wrap items-center gap-5">
            <Link
              to="/quote"
              className="inline-flex items-center gap-2 rounded-md bg-[#142D20] px-6 py-3 text-[14px] font-semibold text-white hover:bg-[#0e2017] transition-colors group"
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

        {/* Bottom-Left Minimal Carousel Indicators, Arrows & Pause Control */}
        <div className="flex items-center gap-3 pt-6">
          <div
            className="flex items-center gap-2 rounded-full bg-white/75 backdrop-blur-xs px-3 py-1.5 border border-[#111111]/10"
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
                  className={`h-2 w-2 rounded-full transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-[#C51E28] scale-115'
                      : 'bg-[#111111]/35 hover:bg-[#111111]/65'
                  }`}
                />
              );
            })}
          </div>

          <div className="flex items-center gap-1.5 pl-1">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous slide"
              className="h-7 w-7 rounded-full border border-[#111111]/18 bg-white/80 text-[#111111] hover:border-[#142D20] hover:bg-[#142D20] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next slide"
              className="h-7 w-7 rounded-full border border-[#111111]/18 bg-white/80 text-[#111111] hover:border-[#142D20] hover:bg-[#142D20] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
              title={paused ? 'Play slideshow' : 'Pause slideshow'}
              className="h-7 w-7 rounded-full border border-[#111111]/18 bg-white/80 text-[#111111] hover:border-[#142D20] hover:bg-[#142D20] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              {paused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
