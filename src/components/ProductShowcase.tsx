import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from '../lib/router';

const navStrip = [
  { id: 'grapes', label: 'Grapes', to: '/products/grapes' },
  { id: 'pomegranates', label: 'Pomegranates', to: '/products/pomegranates' },
  { id: 'onions', label: 'Red Onions', to: '/products/onions' },
  { id: 'turmeric', label: 'Turmeric', to: '/products/turmeric' },
  { id: 'chillies', label: 'Green Chillies', to: '/products/chillies' },
];

const rightGrid = [
  {
    id: 'pomegranates',
    name: 'Pomegranates',
    to: '/products/pomegranates',
    image: '/images/prod-pomegranates.jpg',
    alt: 'Fresh ruby-red Indian pomegranates',
  },
  {
    id: 'onions',
    name: 'Red Onions',
    to: '/products/onions',
    image: '/images/prod-onions.jpg',
    alt: 'Fresh glossy red Indian onions',
  },
  {
    id: 'turmeric',
    name: 'Turmeric',
    to: '/products/turmeric',
    image: '/images/prod-turmeric.jpg',
    alt: 'Fresh golden Indian turmeric rhizomes',
  },
  {
    id: 'chillies',
    name: 'Green Chillies',
    to: '/products/chillies',
    image: '/images/prod-chillies.jpg',
    alt: 'Fresh glossy Indian green chillies',
  },
];

export const ProductShowcase: React.FC = () => {
  return (
    <section aria-label="Export Product Showcase" className="bg-[#FFFFFF]">
      {/* Refined Horizontal Product Navigation Strip */}
      <div className="relative border-y border-[#111111]/10 bg-[#FFFFFF]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-10">
          <nav
            aria-label="Quick product links"
            className="flex items-center justify-between overflow-x-auto no-scrollbar py-4 divide-x divide-[#111111]/15 pr-10 lg:pr-0"
          >
            {navStrip.map((item) => (
              <Link
                key={item.id}
                to={item.to}
                className="shrink-0 lg:flex-1 px-5 text-center text-[11.5px] sm:text-[12px] font-bold uppercase tracking-[0.14em] text-[#111111] hover:text-[#C51E28] transition-colors whitespace-nowrap"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        {/* Subtle Right-Edge Fade Cue for Mobile Horizontal Scroll */}
        <div
          aria-hidden="true"
          className="lg:hidden pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-[#FFFFFF] to-transparent"
        />
      </div>

      {/* Asymmetric Photographic Composition — Full-Bleed with Pure-White Hairline Gap */}
      <div className="w-full bg-[#FFFFFF] p-0 sm:p-2 lg:p-3">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-2 lg:gap-2.5">
          {/* Left Hero Campaign Panel — Fresh Grapes */}
          <Link
            to="/products/grapes"
            className="group relative lg:col-span-6 min-h-[380px] sm:min-h-[460px] lg:min-h-[520px] overflow-hidden bg-[#142D20] flex items-center"
          >
            <img
              src="/images/prod-grapes.jpg"
              alt="Fresh green seedless grapes from India"
              className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.045]"
            />
            {/* Subtle left-weighted scrim for effortless headline legibility */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#142D20]/72 via-[#142D20]/28 to-transparent transition-opacity duration-500 group-hover:opacity-90"
            />
            <div className="relative z-10 p-8 sm:p-12 lg:p-14 max-w-[360px]">
              <h2 className="font-display font-bold text-white text-[42px] sm:text-[52px] lg:text-[58px] leading-[1.02] tracking-[-0.03em]">
                Fresh
                <br />
                grapes.
              </h2>
              <span className="mt-6 inline-flex items-center gap-2 pb-1 border-b border-white/85 text-[14px] font-medium text-white transition-all group-hover:border-[#FFFFFF]">
                <span>Explore product</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </span>
            </div>
          </Link>

          {/* Right Balanced 2×2 Photographic Grid */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-2 lg:gap-2.5">
            {rightGrid.map((product) => (
              <Link
                key={product.id}
                to={product.to}
                className="group relative min-h-[240px] sm:min-h-[250px] lg:min-h-[255px] overflow-hidden bg-[#142D20] flex items-end"
              >
                <img
                  src={product.image}
                  alt={product.alt}
                  className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.055]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#111111]/72 via-[#111111]/18 to-transparent"
                />
                <div className="relative z-10 p-6 sm:p-7 w-full">
                  <h3 className="font-display font-bold text-white text-[22px] sm:text-[24px] leading-tight tracking-[-0.02em]">
                    {product.name}
                  </h3>
                  <span className="mt-2 inline-flex items-center gap-1.5 pb-0.5 border-b border-white/80 text-[12.5px] font-medium text-white/95">
                    <span>Explore product</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
