import React from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { Link } from '../lib/router';
import { featuredProducts, ProductItem } from '../data/siteData';

const productBelts: Record<string, { shortName: string; belt: string }> = {
  grapes: {
    shortName: 'Grapes',
    belt: 'Nashik & Sangli, Maharashtra',
  },
  pomegranates: {
    shortName: 'Pomegranates',
    belt: 'Maharashtra Orchard Belts',
  },
  onions: {
    shortName: 'Red Onions',
    belt: 'Nashik & Manmad Hubs',
  },
  turmeric: {
    shortName: 'Turmeric',
    belt: 'Sangli Spice Belt',
  },
  chillies: {
    shortName: 'Green Chillies',
    belt: 'Maharashtra Growing Zones',
  },
};

const LuxuryProductCard: React.FC<{
  product: ProductItem;
  index: number;
  tall?: boolean;
}> = ({ product, index, tall = false }) => {
  const meta = productBelts[product.id];

  return (
    <article className="group rounded-2xl border border-[#111111]/10 bg-[#FFFFFF] overflow-hidden flex flex-col transition-all duration-300 hover:border-[#142D20]/30 hover:shadow-[0_20px_50px_rgba(20,45,32,0.08)]">
      {/* Photographic Top */}
      <Link
        to={`/products/${product.id}`}
        className={`relative block overflow-hidden bg-[#E4EBDD] ${
          tall ? 'h-[260px] sm:h-[300px]' : 'h-[250px] sm:h-[275px]'
        }`}
      >
        <img
          src={product.image}
          alt={product.imageAlt || product.name}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
        />
        <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-white/92 backdrop-blur-md px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#142D20] shadow-xs">
          <span className="h-1.5 w-1.5 rounded-full bg-[#C51E28]" />
          <span>
            0{index + 1} · {product.categoryLabel}
          </span>
        </div>
      </Link>

      {/* Pure-White Editorial Info Footer */}
      <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between bg-[#FFFFFF]">
        <div>
          <p className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#525852]">
            <MapPin className="w-3.5 h-3.5 text-[#C51E28] shrink-0" />
            <span>{meta?.belt || `Origin: ${product.origin}`}</span>
          </p>

          <Link to={`/products/${product.id}`} className="block mt-1.5">
            <h3 className="font-display text-[23px] sm:text-[26px] font-bold tracking-[-0.02em] text-[#111111] group-hover:text-[#142D20] transition-colors">
              {product.name}
            </h3>
          </Link>

          <p className="mt-2 text-[14.5px] leading-relaxed text-[#525852] line-clamp-2">
            {product.description}
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-[#111111]/10 flex items-center justify-between gap-3">
          <Link
            to={`/products/${product.id}`}
            className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#111111] group-hover:text-[#142D20] transition-colors"
          >
            <span>Explore Product</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>

          <Link
            to={`/quote?product=${encodeURIComponent(product.name)}`}
            className="rounded-md bg-[#E4EBDD]/75 hover:bg-[#142D20] text-[#142D20] hover:text-white px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors"
          >
            Enquire Now
          </Link>
        </div>
      </div>
    </article>
  );
};

export const ProductShowcase: React.FC = () => {
  const topRow = featuredProducts.slice(0, 3);
  const bottomRow = featuredProducts.slice(3, 5);

  return (
    <section aria-label="Export Product Showcase" className="bg-[#FFFFFF]">
      {/* Refined Product Navigation Strip */}
      <div className="border-y border-[#111111]/10 bg-[#FFFFFF]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-10 py-3.5 lg:py-0">
          <nav
            aria-label="Quick product links"
            className="flex flex-wrap lg:flex-nowrap items-center justify-center lg:justify-between gap-2 lg:gap-0 lg:py-4 lg:divide-x lg:divide-[#111111]/15"
          >
            {featuredProducts.map((item, idx) => (
              <Link
                key={item.id}
                to={`/products/${item.id}`}
                className="px-3.5 py-1.5 lg:py-0 lg:flex-1 text-center rounded-full lg:rounded-none bg-[#E4EBDD]/55 lg:bg-transparent text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.12em] text-[#111111] hover:bg-[#142D20] hover:text-white lg:hover:bg-transparent lg:hover:text-[#C51E28] transition-colors whitespace-nowrap"
              >
                <span className="hidden lg:inline text-[#C51E28] mr-1.5 font-mono text-[10.5px]">
                  0{idx + 1}
                </span>
                {productBelts[item.id]?.shortName || item.name}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Apple-Style 3 + 2 Asymmetric Luxury Cards */}
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10 py-12 sm:py-16 lg:py-18">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
          <div>
            <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#142D20]">
              <span className="h-1.5 w-5 bg-[#C51E28] inline-block" />
              Export Portfolio
            </p>
            <h2 className="font-display text-[32px] sm:text-[40px] font-bold leading-[1.08] tracking-[-0.025em] text-[#111111] mt-2">
              Five Core Commodities.
            </h2>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#142D20] hover:underline shrink-0"
          >
            <span>View Full Portfolio</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Row 1: 3 Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {topRow.map((product, idx) => (
            <LuxuryProductCard key={product.id} product={product} index={idx} />
          ))}
        </div>

        {/* Row 2: 2 Wider Asymmetric Luxury Cards */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {bottomRow.map((product, idx) => (
            <LuxuryProductCard
              key={product.id}
              product={product}
              index={idx + 3}
              tall
            />
          ))}
        </div>
      </div>
    </section>
  );
};
