import React from 'react';
import { ArrowRight, Sprout, MapPin, Globe2, ShieldCheck } from 'lucide-react';
import { Link } from '../lib/router';
import { featuredProducts } from '../data/siteData';

const productSubtitles: Record<string, string> = {
  grapes: 'Nashik & Sangli',
  pomegranates: 'Fresh Fruits',
  onions: 'Nashik & Manmad',
  turmeric: 'Sangli Spice Belt',
  chillies: 'Spices & Produce',
};

const highlights = [
  {
    icon: Sprout,
    title: '5 Core Commodities',
    subtitle: 'Focused Indian export portfolio',
  },
  {
    icon: MapPin,
    title: 'Maharashtra Hubs',
    subtitle: 'Nashik · Sangli · Manmad',
  },
  {
    icon: Globe2,
    title: 'B2B Export Ready',
    subtitle: 'International & domestic buyers',
  },
  {
    icon: ShieldCheck,
    title: '6-Stage Quality',
    subtitle: 'Sorted, graded & documented',
  },
];

export const ProductShowcase: React.FC = () => {
  return (
    <section aria-label="Export Product Portfolio" className="bg-[#FFFFFF] py-12 sm:py-16">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        {/* Reference Layout: Left Dark Green Intro Card + Right Tall Portrait Commodity Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* Left Dark Olive-Green Intro Card */}
          <div className="lg:col-span-4 rounded-2xl bg-[#2D4722] text-white p-7 sm:p-9 flex flex-col justify-between min-h-[340px]">
            <div>
              <p className="text-[13px] font-semibold tracking-[0.18em] text-[#E4EBDD]/75">
                ~ 05 ~
              </p>
              <h2 className="font-display text-[28px] sm:text-[32px] font-bold leading-[1.12] tracking-[-0.02em] text-white mt-4 uppercase">
                Five Core
                <br />
                Export
                <br />
                Commodities
              </h2>
              <p className="mt-4 text-[14.5px] leading-relaxed text-[#E4EBDD]/85 max-w-[290px]">
                Every commodity is carefully selected, graded, and packed to match
                international importer and domestic bulk buyer requirements.
              </p>
            </div>

            <div className="mt-8">
              <Link
                to="/products"
                className="inline-flex items-center justify-between gap-4 rounded-full bg-white/12 hover:bg-white hover:text-[#2D4722] border border-white/20 px-5 py-3 text-[13px] font-semibold text-white transition-all w-full sm:w-auto"
              >
                <span>View Full Catalogue</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right 5 Tall Portrait Product Cards */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {featuredProducts.map((product, idx) => (
              <Link
                key={product.id}
                to={`/products/${product.id}`}
                className={`group relative rounded-2xl overflow-hidden bg-[#2D4722] min-h-[260px] sm:min-h-[320px] lg:min-h-[360px] flex items-end ${
                  idx === 4 ? 'col-span-2 sm:col-span-1' : ''
                }`}
              >
                <img
                  src={product.image}
                  alt={product.imageAlt || product.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#1F3316]/95 via-[#1F3316]/25 to-transparent"
                />

                <div className="relative z-10 p-4 w-full">
                  <h3 className="font-display text-[17px] sm:text-[18px] font-bold text-white leading-tight">
                    {product.name.replace('Fresh ', '')}
                  </h3>
                  <div className="mt-1.5 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-medium text-[#E4EBDD]/85 truncate">
                      {productSubtitles[product.id] || product.categoryLabel}
                    </span>
                    <span className="h-7 w-7 rounded-full border border-white/35 bg-white/10 group-hover:bg-white group-hover:text-[#2D4722] text-white flex items-center justify-center shrink-0 transition-colors">
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* 4-Column Rounded Highlights Strip (Matching Reference) */}
        <div className="mt-6 rounded-2xl bg-[#F3F4EF] border border-[#2D4722]/8 px-6 py-7 sm:px-10 sm:py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:divide-x lg:divide-[#2D4722]/10">
            {highlights.map(({ icon: Icon, title, subtitle }, idx) => (
              <div
                key={title}
                className={`flex items-center gap-4 ${
                  idx > 0 ? 'lg:pl-6' : ''
                }`}
              >
                <span className="h-11 w-11 rounded-full bg-white border border-[#2D4722]/12 text-[#2D4722] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </span>
                <div>
                  <p className="font-display text-[18px] font-bold text-[#2D4722] leading-tight">
                    {title}
                  </p>
                  <p className="text-[12.5px] text-[#525852] mt-0.5">
                    {subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
