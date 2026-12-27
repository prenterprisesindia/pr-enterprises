import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from '../lib/router';
import { featuredProducts } from '../data/siteData';

const productDetails: Record<
  string,
  { shortName: string; belt: string; tagline: string }
> = {
  grapes: {
    shortName: 'Grapes',
    belt: 'Nashik & Sangli, Maharashtra',
    tagline: 'Export-grade seedless green table grapes.',
  },
  pomegranates: {
    shortName: 'Pomegranates',
    belt: 'Maharashtra Orchard Belts',
    tagline: 'Ruby-red arils, uniform count & export cartons.',
  },
  onions: {
    shortName: 'Red Onions',
    belt: 'Nashik & Manmad Hubs',
    tagline: 'Cured commercial red onions in breathable sacks.',
  },
  turmeric: {
    shortName: 'Turmeric',
    belt: 'Sangli Spice Belt',
    tagline: 'Golden Indian turmeric for global processors.',
  },
  chillies: {
    shortName: 'Green Chillies',
    belt: 'Maharashtra Growing Zones',
    tagline: 'Sorted fresh green chillies ready for dispatch.',
  },
};

export const ProductShowcase: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section aria-label="Export Product Showcase" className="bg-[#FFFFFF]">
      {/* Top Hairline 5-Product Navigation Strip */}
      <div className="border-y border-[#111111]/10 bg-[#FFFFFF]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-10 py-3.5 lg:py-0">
          <nav
            aria-label="Quick product links"
            className="flex flex-wrap lg:flex-nowrap items-center justify-center lg:justify-between gap-2 lg:gap-0 lg:divide-x lg:divide-[#111111]/12"
          >
            {featuredProducts.map((item, idx) => {
              const isSelected = idx === activeIndex;
              const meta = productDetails[item.id];
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  className={`relative px-4 py-1.5 lg:py-4 lg:flex-1 text-center rounded-full lg:rounded-none text-[11.5px] sm:text-[12px] font-bold uppercase tracking-[0.13em] transition-colors cursor-pointer whitespace-nowrap ${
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
          </nav>
        </div>
      </div>

      {/* Desktop: 5-Panel Expanding Full-Bleed Photographic Showcase */}
      <div className="mx-auto max-w-[1440px] p-2.5 sm:p-3 lg:p-4">
        <div className="hidden lg:flex gap-2.5 h-[540px]">
          {featuredProducts.map((product, idx) => {
            const isActive = idx === activeIndex;
            const meta = productDetails[product.id];
            return (
              <div
                key={product.id}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                className={`relative rounded-2xl overflow-hidden bg-[#142D20] cursor-pointer transition-[flex] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isActive ? 'flex-[2.8]' : 'flex-1'
                }`}
              >
                <img
                  src={product.image}
                  alt={product.imageAlt || product.name}
                  className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out ${
                    isActive ? 'scale-[1.03]' : 'scale-100'
                  }`}
                />

                {/* Subtle Luxury Gradient Overlay */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    isActive
                      ? 'bg-gradient-to-t from-[#142D20]/90 via-[#142D20]/25 to-transparent'
                      : 'bg-gradient-to-t from-[#142D20]/85 via-[#142D20]/30 to-black/10'
                  }`}
                />

                {/* Top Index Pill */}
                <div className="absolute top-5 left-5 z-10 flex items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.14em] backdrop-blur-md transition-colors ${
                      isActive
                        ? 'bg-white text-[#142D20]'
                        : 'bg-black/35 text-white/90 border border-white/15'
                    }`}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C51E28]" />
                    0{idx + 1}
                  </span>
                  {isActive && (
                    <span className="rounded-full bg-black/35 backdrop-blur-md border border-white/15 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-white">
                      {product.categoryLabel}
                    </span>
                  )}
                </div>

                {/* Bottom Typography */}
                <div className="absolute inset-x-0 bottom-0 z-10 p-6 lg:p-8">
                  {isActive ? (
                    <div className="max-w-[440px]">
                      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#E4EBDD]/85 mb-1.5">
                        {meta?.belt}
                      </p>
                      <h2 className="font-display text-[38px] xl:text-[44px] font-bold leading-[1.03] tracking-[-0.03em] text-white">
                        {product.name}.
                      </h2>
                      <p className="mt-2.5 text-[14.5px] text-[#E4EBDD]/90 leading-relaxed">
                        {meta?.tagline}
                      </p>

                      <div className="mt-5 flex flex-wrap items-center gap-4">
                        <Link
                          to={`/products/${product.id}`}
                          className="inline-flex items-center gap-2 rounded-md bg-white px-5 py-2.5 text-[13px] font-semibold text-[#142D20] hover:bg-[#E4EBDD] transition-colors"
                        >
                          <span>Explore Product</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                        <Link
                          to={`/quote?product=${encodeURIComponent(product.name)}`}
                          className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-white border-b border-white/75 pb-0.5 hover:border-white"
                        >
                          <span>Request Quote</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#E4EBDD]/75">
                        {product.categoryLabel.replace('Fresh ', '')}
                      </p>
                      <h3 className="font-display text-[20px] font-bold text-white mt-0.5 leading-tight">
                        {meta?.shortName || product.name}
                      </h3>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile & Tablet: Full-Bleed Photographic Cards */}
        <div className="grid lg:hidden grid-cols-1 sm:grid-cols-2 gap-3">
          {featuredProducts.map((product, idx) => {
            const meta = productDetails[product.id];
            return (
              <Link
                key={product.id}
                to={`/products/${product.id}`}
                className={`group relative rounded-2xl overflow-hidden bg-[#142D20] flex items-end ${
                  idx === 0 ? 'sm:col-span-2 min-h-[300px]' : 'min-h-[240px]'
                }`}
              >
                <img
                  src={product.image}
                  alt={product.imageAlt || product.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#142D20]/90 via-[#142D20]/25 to-transparent"
                />
                <div className="relative z-10 p-5 w-full flex items-end justify-between gap-3">
                  <div>
                    <p className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-[#E4EBDD]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#C51E28]" />
                      0{idx + 1} · {product.categoryLabel}
                    </p>
                    <h3 className="font-display text-[24px] font-bold text-white mt-1 leading-tight">
                      {product.name}.
                    </h3>
                    <p className="text-[12.5px] text-[#E4EBDD]/85 mt-0.5">
                      {meta?.belt}
                    </p>
                  </div>
                  <span className="h-9 w-9 rounded-full bg-white text-[#142D20] flex items-center justify-center shrink-0">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
