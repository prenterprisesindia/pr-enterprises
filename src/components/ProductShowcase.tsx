import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, MapPin, PackageCheck } from 'lucide-react';
import { Link } from '../lib/router';
import { featuredProducts } from '../data/siteData';

const productMeta: Record<
  string,
  { belt: string; packing: string; shortName: string }
> = {
  grapes: {
    shortName: 'Grapes',
    belt: 'Nashik & Sangli Vineyards, Maharashtra',
    packing: 'Ventilated export cartons & punnets',
  },
  pomegranates: {
    shortName: 'Pomegranates',
    belt: 'Maharashtra Orchard Belts',
    packing: 'Cushioned count-graded export cartons',
  },
  onions: {
    shortName: 'Red Onions',
    belt: 'Nashik & Manmad Trading Hubs',
    packing: 'Breathable mesh & leno bulk sacks',
  },
  turmeric: {
    shortName: 'Turmeric',
    belt: 'Sangli Spice Belt, Maharashtra',
    packing: 'Moisture-protected PP woven / kraft sacks',
  },
  chillies: {
    shortName: 'Green Chillies',
    belt: 'Maharashtra Agricultural Zones',
    packing: 'Ventilated export cartons & bulk crates',
  },
};

export const ProductShowcase: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProduct = featuredProducts[activeIndex] || featuredProducts[0];
  const activeMeta = productMeta[activeProduct.id] || productMeta.grapes;

  return (
    <section aria-label="Export Product Showcase" className="bg-[#FFFFFF]">
      {/* 1. Top Interactive 5-Commodity Strip */}
      <div className="border-y border-[#111111]/10 bg-[#FFFFFF]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-10 py-3.5 lg:py-0">
          <div
            role="tablist"
            aria-label="Select export product"
            className="flex flex-wrap lg:flex-nowrap items-center justify-center lg:justify-between gap-2 lg:gap-0 lg:divide-x lg:divide-[#111111]/12"
          >
            {featuredProducts.map((item, idx) => {
              const isSelected = idx === activeIndex;
              const meta = productMeta[item.id];
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIndex(idx)}
                  className={`relative px-4 py-2 lg:py-4 lg:flex-1 text-center rounded-full lg:rounded-none text-[11.5px] sm:text-[12px] font-bold uppercase tracking-[0.13em] transition-colors cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'bg-[#142D20] text-white lg:bg-transparent lg:text-[#142D20]'
                      : 'bg-[#E4EBDD]/55 text-[#111111]/75 hover:text-[#111111] lg:bg-transparent'
                  }`}
                >
                  <span className="hidden lg:inline text-[#C51E28] mr-1.5 font-mono text-[10.5px]">
                    0{idx + 1}
                  </span>
                  {meta?.shortName || item.name}
                  {isSelected && (
                    <span
                      aria-hidden="true"
                      className="hidden lg:block absolute inset-x-0 bottom-0 h-[2.5px] bg-[#C51E28]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 2. Interactive Editorial Spotlight Stage */}
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10 py-10 sm:py-14 lg:py-16">
        <div className="rounded-2xl border border-[#142D20]/12 bg-[#FFFFFF] overflow-hidden shadow-[0_12px_40px_rgba(20,45,32,0.06)] grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left: High-Impact Commodity Visual */}
          <div className="lg:col-span-6 relative min-h-[300px] sm:min-h-[380px] lg:min-h-[460px] bg-[#E4EBDD] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeProduct.id}
                src={activeProduct.image}
                alt={activeProduct.imageAlt || activeProduct.name}
                initial={{ opacity: 0.4, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.4 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </AnimatePresence>

            <div className="absolute top-4 left-4 z-10 inline-flex items-center gap-2 rounded-full bg-white/92 backdrop-blur-md px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#142D20] shadow-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C51E28]" />
              <span>
                0{activeIndex + 1} / 0{featuredProducts.length} · {activeProduct.categoryLabel}
              </span>
            </div>
          </div>

          {/* Right: Editorial Details & Commercial Actions */}
          <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-between bg-[#FFFFFF]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProduct.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.28 }}
              >
                <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#142D20] mb-3">
                  <span className="h-1.5 w-5 bg-[#C51E28] inline-block" />
                  <span>{activeProduct.categoryLabel} · Origin: {activeProduct.origin}</span>
                </div>

                <h2 className="font-display text-[34px] sm:text-[44px] lg:text-[48px] font-bold leading-[1.04] tracking-[-0.03em] text-[#111111]">
                  {activeProduct.name}.
                </h2>

                <p className="mt-4 text-[15.5px] sm:text-[16.5px] leading-relaxed text-[#525852] max-w-[500px]">
                  {activeProduct.description}
                </p>

                <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="rounded-xl bg-[#E4EBDD]/55 border border-[#142D20]/10 p-4">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#142D20]">
                      <MapPin className="w-3.5 h-3.5 text-[#C51E28]" />
                      <span>Sourcing Belt</span>
                    </div>
                    <p className="mt-1.5 text-[13.5px] font-semibold text-[#111111] leading-snug">
                      {activeMeta.belt}
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#E4EBDD]/55 border border-[#142D20]/10 p-4">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#142D20]">
                      <PackageCheck className="w-3.5 h-3.5 text-[#142D20]" />
                      <span>Export Packing</span>
                    </div>
                    <p className="mt-1.5 text-[13.5px] font-semibold text-[#111111] leading-snug">
                      {activeMeta.packing}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 pt-6 border-t border-[#111111]/10 flex flex-wrap items-center gap-4">
              <Link
                to={`/products/${activeProduct.id}`}
                className="inline-flex items-center gap-2 rounded-md bg-[#142D20] px-6 py-3.5 text-[14px] font-semibold text-white hover:bg-[#1e422f] transition-colors group"
              >
                <span>Explore {activeMeta.shortName}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
              <Link
                to={`/quote?product=${encodeURIComponent(activeProduct.name)}`}
                className="inline-flex items-center gap-1.5 pb-1 border-b border-[#111111] text-[14px] font-semibold text-[#111111] hover:text-[#142D20] hover:border-[#C51E28] transition-colors"
              >
                <span>Request Bulk Quote</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* 3. Bottom 5-Commodity Selector Thumbnails */}
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {featuredProducts.map((product, idx) => {
            const isSelected = idx === activeIndex;
            const meta = productMeta[product.id];
            return (
              <button
                key={product.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveIndex(idx)}
                className={`group relative text-left rounded-xl border p-2.5 transition-all cursor-pointer flex items-center gap-3 ${
                  idx === 4 ? 'col-span-2 sm:col-span-1' : ''
                } ${
                  isSelected
                    ? 'bg-[#142D20] text-white border-[#142D20] shadow-sm'
                    : 'bg-[#FFFFFF] text-[#111111] border-[#111111]/10 hover:border-[#142D20]/35 hover:bg-[#E4EBDD]/30'
                }`}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-12 w-12 rounded-lg object-cover shrink-0"
                />
                <div className="min-w-0">
                  <p
                    className={`text-[10px] font-bold uppercase tracking-[0.12em] ${
                      isSelected ? 'text-[#E4EBDD]/75' : 'text-[#525852]'
                    }`}
                  >
                    0{idx + 1} · {product.categoryLabel.replace('Fresh ', '')}
                  </p>
                  <p
                    className={`font-display text-[14.5px] font-bold truncate mt-0.5 ${
                      isSelected ? 'text-white' : 'text-[#111111]'
                    }`}
                  >
                    {meta?.shortName || product.name}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
