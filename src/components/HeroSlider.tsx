import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { heroSlides } from '../data/siteData';
import { Link } from '../lib/router';

export const HeroSlider: React.FC = () => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => {
    setActive((prev) => (prev + 1) % heroSlides.length);
  }, []);

  const prev = useCallback(() => {
    setActive((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(next, 6500);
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

  const slide = heroSlides[active];

  return (
    <section
      id="home"
      aria-roledescription="carousel"
      aria-label="Featured Agricultural Export Highlights"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="relative w-full h-[610px] sm:h-[670px] lg:h-[710px] overflow-hidden bg-[#18231A]"
    >
      {/* Background Images with Smooth Crossfade & Subtle Ken Burns Drift */}
      <AnimatePresence mode="sync">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0, scale: 1.07 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ opacity: { duration: 0.9, ease: [0.22, 1, 0.36, 1] }, scale: { duration: 6.5, ease: 'easeOut' } }}
          className="absolute inset-0"
        >
          <img
            src={slide.image}
            alt={slide.imageAlt}
            className="w-full h-full object-cover object-center"
          />
          {/* Rich luxury cinematic gradient scrim */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#121c14]/90 via-[#18231A]/55 to-[#18231A]/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#121c14]/70 via-transparent to-[#121c14]/25" />
        </motion.div>
      </AnimatePresence>

      {/* Slide Content */}
      <div className="relative z-10 mx-auto max-w-[1360px] h-full px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
        <div className="max-w-[740px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="inline-flex items-center gap-2.5 text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.16em] text-[#E4EDCE] mb-5">
                <span className="h-[2px] w-7 bg-[#E9A044] inline-block" />
                {slide.eyebrow}
              </span>

              <h1 className="font-display font-bold text-[#FFFFFF] text-[36px] sm:text-[50px] lg:text-[62px] leading-[1.08] tracking-[-0.025em] whitespace-pre-line">
                {slide.headline}
              </h1>

              <p className="mt-5 text-[16px] sm:text-[18px] leading-[1.6] text-[#F4F3E5]/90 max-w-[560px]">
                {slide.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to={slide.primaryCta.href}
                  className="inline-flex items-center gap-2 rounded-md bg-[#E9A044] px-6 py-3.5 text-[14.5px] font-semibold text-[#18231A] hover:bg-[#dfa042] transition-colors shadow-sm"
                >
                  {slide.primaryCta.label}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                {slide.secondaryCta && (
                  <Link
                    to={slide.secondaryCta.href}
                    className="inline-flex items-center gap-2 rounded-md border border-[#F4F3E5]/45 bg-[#18231A]/30 backdrop-blur-sm px-6 py-3.5 text-[14.5px] font-semibold text-[#F4F3E5] hover:bg-[#F4F3E5] hover:text-[#18231A] transition-colors"
                  >
                    {slide.secondaryCta.label}
                  </Link>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Carousel Controls Bar */}
      <div className="absolute bottom-6 left-0 right-0 z-20">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Slide Indicators */}
          <div className="flex items-center gap-2.5" role="tablist" aria-label="Choose slide">
            {heroSlides.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={idx === active}
                aria-label={`Slide ${idx + 1}: ${s.eyebrow}`}
                onClick={() => setActive(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === active ? 'w-10 bg-[#E9A044]' : 'w-4 bg-[#F4F3E5]/45 hover:bg-[#F4F3E5]/80'
                }`}
              />
            ))}
            <span className="ml-2 text-[12px] font-medium text-[#F4F3E5]/80 tabular-nums">
              0{active + 1} / 0{heroSlides.length}
            </span>
          </div>

          {/* Prev / Pause / Next */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
              className="h-9 w-9 inline-flex items-center justify-center rounded-md border border-[#F4F3E5]/30 bg-[#18231A]/40 backdrop-blur-sm text-[#F4F3E5] hover:bg-[#31552C] transition-colors cursor-pointer"
            >
              {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            </button>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous slide"
              className="h-9 w-9 inline-flex items-center justify-center rounded-md border border-[#F4F3E5]/30 bg-[#18231A]/40 backdrop-blur-sm text-[#F4F3E5] hover:bg-[#31552C] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next slide"
              className="h-9 w-9 inline-flex items-center justify-center rounded-md border border-[#F4F3E5]/30 bg-[#18231A]/40 backdrop-blur-sm text-[#F4F3E5] hover:bg-[#31552C] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
