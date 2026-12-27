import React from 'react';
import { ArrowRight, MapPin, PackageCheck, ShieldCheck, Layers } from 'lucide-react';
import { Link } from '../lib/router';
import { featuredProducts } from '../data/siteData';

interface ProductsPageProps {
  selectedFilter: string;
  onSelectFilter: (filter: string) => void;
}

const filterTabs = [
  { id: 'all', label: 'All Products', count: 5 },
  { id: 'fresh-fruits', label: 'Fresh Fruits', count: 2 },
  { id: 'fresh-vegetables', label: 'Fresh Vegetables', count: 1 },
  { id: 'spices', label: 'Spices', count: 2 },
];

const sourcingBelts: Record<string, string> = {
  grapes: 'Nashik & Sangli Belts, Maharashtra',
  pomegranates: 'Maharashtra Orchard Belts',
  onions: 'Nashik & Manmad Hubs, Maharashtra',
  turmeric: 'Sangli Spice Belt, Maharashtra',
  chillies: 'Maharashtra Agricultural Belts',
};

export const ProductsPage: React.FC<ProductsPageProps> = ({
  selectedFilter,
  onSelectFilter,
}) => {
  const visibleProducts =
    selectedFilter === 'all'
      ? featuredProducts
      : featuredProducts.filter((p) => p.category === selectedFilter);

  return (
    <div className="bg-[#FFFFFF] text-[#111111]">
      {/* 1. Split Hero with 5-Product Visual Bento */}
      <section className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10 pt-12 pb-14 lg:pt-18 lg:pb-18">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2 text-[12.5px] text-[#525852] mb-5">
              <Link to="/" className="hover:text-[#142D20]">
                Home
              </Link>
              <span>/</span>
              <span className="text-[#111111] font-medium">Our Products</span>
            </div>

            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#142D20] mb-4">
              <span className="h-1.5 w-6 bg-[#C51E28] inline-block" />
              Export Portfolio · 5 Core Commodities
            </div>
            <h1 className="font-display text-[40px] sm:text-[54px] font-bold leading-[1.04] tracking-[-0.03em] text-[#111111]">
              Selected for Quality.
              <br />
              Prepared for Trade.
            </h1>
            <p className="mt-5 text-[16.5px] leading-relaxed text-[#525852] max-w-[540px]">
              PR Enterprises focuses exclusively on five Indian agricultural
              commodities—<strong className="font-semibold text-[#111111]">Fresh Green Grapes, Pomegranates, Red Onions, Turmeric,</strong> and <strong className="font-semibold text-[#111111]">Green Chillies</strong>—for international importers and domestic bulk buyers.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/quote"
                className="inline-flex items-center gap-2 rounded-md bg-[#142D20] px-6 py-3.5 text-[14px] font-semibold text-white hover:bg-[#1e422f] transition-colors"
              >
                <span>Request Bulk Quotation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/export-solutions"
                className="inline-flex items-center gap-2 border-b border-[#111111] pb-1 text-[14px] font-semibold text-[#111111] hover:text-[#142D20] hover:border-[#142D20] transition-colors"
              >
                <span>Export Process</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right: 5-Product Visual Mosaic */}
          <div className="lg:col-span-6 grid grid-cols-3 gap-3">
            <Link
              to="/products/grapes"
              className="col-span-2 row-span-2 group relative overflow-hidden rounded-xl border border-[#111111]/10 bg-[#E4EBDD]"
            >
              <img
                src="/images/prod-grapes.jpg"
                alt="Fresh Green Grapes"
                className="w-full h-full min-h-[260px] object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent p-4">
                <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#E4EBDD]">
                  Fresh Fruits
                </span>
                <p className="font-display text-[18px] font-bold text-white">
                  Fresh Green Grapes
                </p>
              </div>
            </Link>

            {featuredProducts.slice(1).map((item) => (
              <Link
                key={item.id}
                to={`/products/${item.id}`}
                className="group relative overflow-hidden rounded-xl border border-[#111111]/10 bg-[#E4EBDD] h-[126px] sm:h-[145px]"
              >
                <img
                  src={item.image}
                  alt={item.imageAlt || item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent p-2.5">
                  <p className="font-display text-[13px] font-bold text-white leading-tight">
                    {item.name}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Interactive Filter & Alternating Editorial Product Showcase (#E4EBDD) */}
      <section className="bg-[#E4EBDD] py-16 lg:py-20">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
          {/* Category Filter Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 pb-8 border-b border-[#142D20]/15">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#142D20]">
                Commercial Catalogue
              </p>
              <h2 className="font-display text-[28px] sm:text-[34px] font-bold text-[#111111] mt-1">
                Browse by Category
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {filterTabs.map((tab) => {
                const active = selectedFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onSelectFilter(tab.id)}
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13.5px] font-semibold transition-all cursor-pointer ${
                      active
                        ? 'bg-[#142D20] text-white shadow-sm'
                        : 'bg-white text-[#142D20] border border-[#142D20]/15 hover:border-[#142D20]'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`text-[11px] px-1.5 py-0.5 rounded-full ${
                        active
                          ? 'bg-white/20 text-white'
                          : 'bg-[#E4EBDD] text-[#142D20]'
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Alternating Editorial Product Rows */}
          <div className="mt-10 space-y-6">
            {visibleProducts.map((product, idx) => {
              const imageRight = idx % 2 === 1;
              return (
                <article
                  key={product.id}
                  className="rounded-xl bg-white border border-[#142D20]/10 overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12 items-stretch"
                >
                  <div
                    className={`lg:col-span-5 overflow-hidden bg-[#E4EBDD] ${
                      imageRight ? 'lg:order-2' : ''
                    }`}
                  >
                    <Link
                      to={`/products/${product.id}`}
                      className="block h-full group"
                    >
                      <img
                        src={product.image}
                        alt={product.imageAlt || product.name}
                        className="w-full h-[260px] sm:h-[310px] lg:h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </Link>
                  </div>

                  <div
                    className={`lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between ${
                      imageRight ? 'lg:order-1' : ''
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="inline-flex items-center rounded-full bg-[#E4EBDD] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#142D20]">
                          {product.categoryLabel}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#525852]">
                          <MapPin className="w-3.5 h-3.5 text-[#C51E28]" />
                          {sourcingBelts[product.id] || `Origin: ${product.origin}`}
                        </span>
                      </div>

                      <h3 className="font-display text-[28px] sm:text-[34px] font-bold tracking-[-0.02em] text-[#111111]">
                        {product.name}
                      </h3>
                      <p className="mt-3 text-[15.5px] leading-relaxed text-[#525852] max-w-[600px]">
                        {product.description}
                      </p>

                      <div className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#E4EBDD]/50 border border-[#142D20]/10 px-3.5 py-2 text-[13px] font-medium text-[#142D20]">
                        <PackageCheck className="w-4 h-4 shrink-0" />
                        <span>{product.formsNote}</span>
                      </div>
                    </div>

                    <div className="mt-7 pt-5 border-t border-[#111111]/10 flex flex-wrap items-center gap-4">
                      <Link
                        to={`/quote?product=${encodeURIComponent(product.name)}`}
                        className="inline-flex items-center gap-2 rounded-md bg-[#142D20] px-5 py-3 text-[13.5px] font-semibold text-white hover:bg-[#1e422f] transition-colors"
                      >
                        <span>Request Quote</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                      <Link
                        to={`/products/${product.id}`}
                        className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#111111] hover:text-[#142D20] border-b border-[#111111]/30 hover:border-[#142D20] pb-0.5 transition-colors"
                      >
                        <span>View Product Specifications</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. B2B Buyer Assurance Strip (#142D20) */}
      <section className="bg-[#142D20] text-white py-16">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="rounded-xl bg-white/10 border border-white/15 p-6">
              <ShieldCheck className="w-5 h-5 text-[#E4EBDD] mb-3" />
              <h3 className="font-display text-[19px] font-bold text-white">
                Visual &amp; Size Grading
              </h3>
              <p className="mt-1.5 text-[14px] text-[#E4EBDD]/85 leading-relaxed">
                Every lot is sorted to match buyer sizing, colour, and commercial
                export tolerances before packing.
              </p>
            </div>
            <div className="rounded-xl bg-white/10 border border-white/15 p-6">
              <PackageCheck className="w-5 h-5 text-[#E4EBDD] mb-3" />
              <h3 className="font-display text-[19px] font-bold text-white">
                Product-Matched Packaging
              </h3>
              <p className="mt-1.5 text-[14px] text-[#E4EBDD]/85 leading-relaxed">
                Ventilated fruit cartons, punnets, mesh onion bags, and moisture-safe
                spice sacks tailored per order.
              </p>
            </div>
            <div className="rounded-xl bg-white/10 border border-white/15 p-6">
              <Layers className="w-5 h-5 text-[#E4EBDD] mb-3" />
              <h3 className="font-display text-[19px] font-bold text-white">
                Multi-Product Enquiries
              </h3>
              <p className="mt-1.5 text-[14px] text-[#E4EBDD]/85 leading-relaxed">
                Request quotations for a single commodity or combine multiple Indian
                products in one commercial enquiry.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-6 border-t border-white/15">
            <div>
              <h3 className="font-display text-[24px] sm:text-[28px] font-bold text-white">
                Looking for varieties, packaging, or seasonal availability?
              </h3>
              <p className="text-[14.5px] text-[#E4EBDD]/85 mt-1">
                Share your target volume and destination port for a tailored B2B quotation.
              </p>
            </div>
            <Link
              to="/quote"
              className="inline-flex items-center gap-2 rounded-md bg-white px-6 py-3.5 text-[14px] font-semibold text-[#142D20] hover:bg-[#E4EBDD] transition-colors shrink-0"
            >
              <span>Request a Business Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
