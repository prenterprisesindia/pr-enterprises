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
    category: 'Fresh Fruits',
    name: 'Pomegranates',
    to: '/products/pomegranates',
    image: '/images/prod-pomegranates.jpg',
    alt: 'Fresh ruby-red Indian pomegranates',
  },
  {
    id: 'onions',
    category: 'Fresh Vegetables',
    name: 'Red Onions',
    to: '/products/onions',
    image: '/images/prod-onions.jpg',
    alt: 'Fresh glossy red Indian onions',
  },
  {
    id: 'turmeric',
    category: 'Spices',
    name: 'Turmeric',
    to: '/products/turmeric',
    image: '/images/prod-turmeric.jpg',
    alt: 'Fresh golden Indian turmeric rhizomes',
  },
  {
    id: 'chillies',
    category: 'Spices',
    name: 'Green Chillies',
    to: '/products/chillies',
    image: '/images/prod-chillies.jpg',
    alt: 'Fresh glossy Indian green chillies',
  },
];

export const ProductShowcase: React.FC = () => {
  return (
    <section aria-label="Export Product Showcase" className="bg-[#FFFFFF]">
      {/* Refined Product Navigation Strip — Symmetrical Pills on Mobile, Clean Hairline Bar on Desktop */}
      <div className="border-y border-[#111111]/10 bg-[#FFFFFF]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-10 py-3.5 lg:py-0">
          <nav
            aria-label="Quick product links"
            className="flex flex-wrap lg:flex-nowrap items-center justify-center lg:justify-between gap-2 lg:gap-0 lg:py-4 lg:divide-x lg:divide-[#111111]/15"
          >
            {navStrip.map((item) => (
              <Link
                key={item.id}
                to={item.to}
                className="px-3.5 py-1.5 lg:py-0 lg:flex-1 text-center rounded-full lg:rounded-none bg-[#E4EBDD]/55 lg:bg-transparent text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.12em] text-[#111111] hover:bg-[#142D20] hover:text-white lg:hover:bg-transparent lg:hover:text-[#C51E28] transition-colors whitespace-nowrap"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Asymmetric Photographic Composition — Intentional 1+4 Bento on Both Desktop and Mobile */}
      <div className="mx-auto max-w-[1440px] bg-[#FFFFFF] p-2.5 sm:p-3 lg:p-3.5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-2.5 lg:gap-3">
          {/* Left Hero Campaign Panel — Fresh Grapes */}
          <Link
            to="/products/grapes"
            className="group relative lg:col-span-6 min-h-[340px] sm:min-h-[440px] lg:min-h-[540px] rounded-xl overflow-hidden bg-[#142D20] flex items-end lg:items-center"
          >
            <img
              src="/images/prod-grapes.jpg"
              alt="Fresh green seedless grapes from India"
              className="absolute inset-0 w-full h-full object-cover object-[70%_center] sm:object-center transition-transform duration-700 ease-out group-hover:scale-[1.045]"
            />
            {/* Clean Forest-Tinted Gradient for Crisp Typography */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#142D20]/85 via-[#142D20]/30 to-transparent"
            />
            <div className="relative z-10 p-7 sm:p-11 lg:p-14 w-full max-w-[380px]">
              <p className="inline-flex items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#E4EBDD] mb-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C51E28]" />
                Fresh Fruits
              </p>
              <h2 className="font-display font-bold text-white text-[36px] sm:text-[48px] lg:text-[56px] leading-[1.02] tracking-[-0.03em]">
                Fresh
                <br />
                grapes.
              </h2>
              <div className="mt-5 inline-flex items-center gap-2.5 text-[13.5px] font-semibold text-white">
                <span className="pb-0.5 border-b border-white/80 group-hover:border-white">
                  Explore product
                </span>
                <span className="h-7 w-7 rounded-full bg-white/15 backdrop-blur-xs flex items-center justify-center transition-transform duration-200 group-hover:translate-x-1 group-hover:bg-[#142D20]">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </Link>

          {/* Right Balanced 2×2 Photographic Grid (2-col on Mobile too!) */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-2.5 lg:gap-3">
            {rightGrid.map((product) => (
              <Link
                key={product.id}
                to={product.to}
                className="group relative min-h-[210px] sm:min-h-[250px] lg:min-h-[264px] rounded-xl overflow-hidden bg-[#142D20] flex items-end"
              >
                <img
                  src={product.image}
                  alt={product.alt}
                  className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.055]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#142D20]/88 via-[#142D20]/22 to-transparent"
                />
                <div className="relative z-10 p-4 sm:p-6 w-full flex items-end justify-between gap-2">
                  <div>
                    <p className="text-[9.5px] sm:text-[10.5px] font-bold uppercase tracking-[0.15em] text-[#E4EBDD]/90 mb-1">
                      {product.category}
                    </p>
                    <h3 className="font-display font-bold text-white text-[17px] sm:text-[22px] leading-tight tracking-[-0.02em]">
                      {product.name}
                    </h3>
                    <span className="mt-1.5 hidden sm:inline-flex items-center gap-1.5 pb-0.5 border-b border-white/75 text-[12px] font-medium text-white/95">
                      <span>Explore product</span>
                      <ArrowRight className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-1" />
                    </span>
                  </div>
                  <span className="sm:hidden h-7 w-7 rounded-full bg-white/15 backdrop-blur-xs text-white flex items-center justify-center shrink-0">
                    <ArrowRight className="w-3.5 h-3.5" />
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
