import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Package,
  ShieldCheck,
  Globe2,
  Truck,
  FileCheck2,
  ThermometerSnowflake,
  Layers,
  Users,
  MessageSquare,
  Handshake,
  Compass,
} from 'lucide-react';
import {
  images,
  productCategories,
  featuredProducts,
  workflowStages,
  infrastructureCapabilities,
  complianceStandards,
  whyChoosePoints,
} from '../data/siteData';
import { WorkflowIcon } from './AgriculturalIcons';

import { Link } from '../lib/router';

interface HomepageSectionsProps {
  selectedFilter: string;
  onSelectFilter: (id: string) => void;
  onEnquireProduct: (productName: string) => void;
  onlySections?: Array<'products' | 'process' | 'infrastructure' | 'quality' | 'packaging' | 'global-markets'>;
}

const whyIcons: Record<string, React.ReactNode> = {
  selection: <CheckCircle2 className="w-6 h-6" />,
  portfolio: <Layers className="w-6 h-6" />,
  buyer: <Compass className="w-6 h-6" />,
  coordination: <Globe2 className="w-6 h-6" />,
  transparency: <MessageSquare className="w-6 h-6" />,
  relationships: <Handshake className="w-6 h-6" />,
};

export const HomepageSections: React.FC<HomepageSectionsProps> = ({
  selectedFilter,
  onSelectFilter,
  onEnquireProduct,
  onlySections,
}) => {
  const show = (id: 'products' | 'process' | 'infrastructure' | 'quality' | 'packaging' | 'global-markets') =>
    !onlySections || onlySections.includes(id);
  const filteredProducts = featuredProducts.filter((p) => {
    if (selectedFilter === 'all') return true;
    return p.category === selectedFilter || p.id === selectedFilter;
  });

  const filterTabs = [
    { id: 'all', label: 'All Products' },
    { id: 'fresh-fruits', label: 'Fresh Fruits' },
    { id: 'fresh-vegetables', label: 'Fresh Vegetables' },
    { id: 'spices', label: 'Spices' },
  ];

  return (
    <>
      {/* SECTION 03 — Company Introduction (Natural Cream) */}
      {!onlySections && (
      <section id="about" className="bg-botanical-cream py-20 lg:py-28">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Image */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65 }}
              className="lg:col-span-6 relative"
            >
              <div className="overflow-hidden rounded-xl border border-[#31552C]/12 shadow-lg shadow-[#18231A]/8 bg-[#E4EDCE]">
                <img
                  src={images.aboutFarm}
                  alt="Organized Indian agricultural rows symbolizing commercial sourcing"
                  className="w-full h-[380px] sm:h-[460px] object-cover"
                  loading="lazy"
                />
              </div>
              {/* Subtle organic floating caption band */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:right-6 bg-[#31552C] text-[#F4F3E5] px-6 py-4 rounded-lg shadow-lg max-w-[290px]">
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#E9A044] font-semibold">
                  Commercial B2B Export
                </p>
                <p className="font-display text-[15px] font-semibold mt-1 leading-snug">
                  Fresh Fruits, Vegetables &amp; Authentic Indian Spices
                </p>
              </div>
            </motion.div>

            {/* Right Narrative */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65 }}
              className="lg:col-span-6 lg:pl-4"
            >
              <p className="text-[12.5px] font-semibold uppercase tracking-[0.16em] text-[#789B42] mb-3 flex items-center gap-2.5">
                <span className="h-[2px] w-6 bg-[#789B42]" />
                Welcome to PR Enterprises
              </p>
              <h2 className="font-display text-[34px] sm:text-[42px] lg:text-[46px] font-bold leading-[1.12] text-[#18231A]">
                Connecting Indian Agriculture with Global Business.
              </h2>
              <p className="mt-6 text-[16.5px] leading-[1.7] text-[#60695D]">
                PR Enterprises specializes in agricultural products and spices, connecting
                international and domestic buyers with India&apos;s diverse produce through
                professional export solutions.
              </p>
              <p className="mt-4 text-[16.5px] leading-[1.7] text-[#60695D]">
                Our approach focuses on product quality, buyer requirements, transparent
                communication, and long-term commercial relationships.
              </p>

              <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-4 border-t border-[#31552C]/12 pt-6">
                <div>
                  <p className="font-display font-bold text-[15px] text-[#31552C]">Origin</p>
                  <p className="text-[13.5px] text-[#60695D] mt-0.5">India</p>
                </div>
                <div>
                  <p className="font-display font-bold text-[15px] text-[#31552C]">Focus</p>
                  <p className="text-[13.5px] text-[#60695D] mt-0.5">B2B Bulk Supply</p>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <p className="font-display font-bold text-[15px] text-[#31552C]">Portfolio</p>
                  <p className="text-[13.5px] text-[#60695D] mt-0.5">Fruits, Veg &amp; Spices</p>
                </div>
              </div>

              <div className="mt-8">
                <a
                  href="#process"
                  className="inline-flex items-center gap-2 rounded-md bg-[#31552C] px-6 py-3.5 text-[14.5px] font-semibold text-[#F4F3E5] hover:bg-[#213b1e] transition-colors"
                >
                  Discover Our Company
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      )}

      {/* SECTION 04 — Our Product Categories (Pure White) */}
      {!onlySections && (
      <section id="product-categories" className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-[640px]">
              <p className="text-[12.5px] font-semibold uppercase tracking-[0.16em] text-[#789B42] mb-3">
                Core Export Divisions
              </p>
              <h2 className="font-display text-[34px] sm:text-[42px] lg:text-[46px] font-bold leading-[1.12] text-[#18231A]">
                Explore Our Agricultural Portfolio.
              </h2>
            </div>
            <p className="text-[15.5px] text-[#60695D] max-w-[380px]">
              Structured across three core commercial categories engineered for future expansion
              and buyer-specific trade needs.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {productCategories.map((cat) => (
              <div
                key={cat.id}
                className="group relative overflow-hidden rounded-xl min-h-[440px] flex flex-col justify-end bg-[#18231A] border border-[#31552C]/10"
              >
                <img
                  src={cat.image}
                  alt={cat.imageAlt}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#18231A]/94 via-[#18231A]/58 to-[#18231A]/15" />
                <div className="relative z-10 p-7 sm:p-8">
                  <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#E9A044] mb-2">
                    {cat.itemsSummary}
                  </p>
                  <h3 className="font-display text-[28px] font-bold text-white leading-tight">
                    {cat.name}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#F4F3E5]/85">
                    {cat.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectFilter(cat.id);
                      document
                        .getElementById('featured-products')
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="mt-5 inline-flex items-center gap-2 text-[14px] font-semibold text-[#E4EDCE] hover:text-[#E9A044] transition-colors cursor-pointer"
                  >
                    Explore Category
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* SECTION 05 — Featured Products (Light Agricultural Green) */}
      {show('products') && (
      <section id="featured-products" className="bg-botanical-green py-20 lg:py-28">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-[12.5px] font-semibold uppercase tracking-[0.16em] text-[#31552C] mb-3">
                Commercial Catalogue
              </p>
              <h2 className="font-display text-[34px] sm:text-[42px] lg:text-[46px] font-bold leading-[1.12] text-[#18231A]">
                Selected for Quality.
                <br className="hidden sm:block" /> Prepared for Trade.
              </h2>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter products">
              {filterTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedFilter === tab.id}
                  onClick={() => onSelectFilter(tab.id)}
                  className={`px-4 py-2 rounded-md text-[13.5px] font-semibold transition-colors cursor-pointer ${
                    selectedFilter === tab.id
                      ? 'bg-[#31552C] text-[#F4F3E5]'
                      : 'bg-[#F4F3E5] text-[#18231A] hover:bg-white border border-[#31552C]/12'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div
            className={`grid grid-cols-1 sm:grid-cols-2 ${
              filteredProducts.length === 5
                ? 'lg:grid-cols-6'
                : filteredProducts.length === 1
                  ? 'lg:grid-cols-2 max-w-2xl'
                  : 'lg:grid-cols-2'
            } gap-6`}
          >
            {filteredProducts.map((product, idx) => (
              <article
                key={product.id}
                className={`group flex flex-col bg-white rounded-xl overflow-hidden border border-[#31552C]/10 hover:border-[#789B42]/45 transition-all duration-300 shadow-sm hover:shadow-md ${
                  filteredProducts.length === 5
                    ? idx < 3
                      ? 'lg:col-span-2'
                      : 'lg:col-span-3'
                    : ''
                }`}
              >
                <div className="aspect-[16/11] overflow-hidden bg-[#E4EDCE] relative">
                  <img
                    src={product.image}
                    alt={product.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 bg-[#F4F3E5]/95 backdrop-blur-sm text-[#31552C] text-[11.5px] font-semibold uppercase tracking-[0.08em] px-3 py-1 rounded">
                    {product.categoryLabel}
                  </span>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-[23px] font-bold text-[#18231A]">
                      {product.name}
                    </h3>
                    <span className="text-[12px] font-medium text-[#789B42] shrink-0">
                      Origin: {product.origin}
                    </span>
                  </div>
                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#60695D] flex-1">
                    {product.description}
                  </p>
                  <p className="mt-3 text-[12px] font-medium text-[#31552C]/80">
                    {product.formsNote}
                  </p>

                  <div className="mt-5 pt-4 border-t border-[#31552C]/10 flex items-center justify-between gap-3">
                    <Link
                      to={`/products/${product.id}`}
                      className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#31552C] hover:text-[#789B42] transition-colors"
                    >
                      View Details
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => onEnquireProduct(product.name)}
                      className="inline-flex items-center gap-1.5 rounded-md bg-[#31552C] px-4 py-2 text-[13px] font-semibold text-[#F4F3E5] hover:bg-[#213b1e] transition-colors cursor-pointer"
                    >
                      Enquire Now
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* SECTION 06 — Our Working Process (Natural Cream — Groundy-inspired illustrated workflow) */}
      {show('process') && (
      <section id="process" className="bg-botanical-cream py-20 lg:py-28">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-[700px] mx-auto mb-16">
            <p className="text-[12.5px] font-semibold uppercase tracking-[0.16em] text-[#789B42] mb-3">
              Structured Export Workflow
            </p>
            <h2 className="font-display text-[34px] sm:text-[42px] lg:text-[46px] font-bold leading-[1.12] text-[#18231A]">
              From Indian Origins to Your Destination.
            </h2>
            <p className="mt-4 text-[16px] text-[#60695D]">
              A transparent, step-by-step commercial workflow designed to keep international and
              domestic bulk buyers informed at every milestone.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 relative">
            {workflowStages.map((stage, idx) => (
              <div key={stage.id} className="relative flex flex-col items-start lg:items-center lg:text-center">
                {/* Connecting subtle arrow between desktop stages */}
                {idx < workflowStages.length - 1 && (
                  <div
                    className="hidden lg:flex items-center justify-center absolute top-11 -right-4 w-8 text-[#789B42]/70"
                    aria-hidden="true"
                  >
                    <ArrowRight className="w-5 h-5" />
                  </div>
                )}

                <div className="flex lg:flex-col items-center gap-4 lg:gap-0 w-full">
                  <div className="relative shrink-0 h-22 w-22 rounded-2xl bg-[#E4EDCE] border border-[#31552C]/12 flex items-center justify-center text-[#31552C] shadow-sm">
                    <WorkflowIcon id={stage.id} className="w-11 h-11" />
                    <span className="absolute -top-2.5 -right-2.5 h-6 w-6 rounded-full bg-[#31552C] text-[#F4F3E5] text-[11px] font-bold flex items-center justify-center">
                      {stage.step}
                    </span>
                  </div>

                  <div className="lg:mt-5">
                    <h3 className="font-display text-[16.5px] font-bold text-[#18231A] leading-snug">
                      {stage.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-[#60695D]">
                      {stage.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* SECTION 07 — Factory & Infrastructure (Soft Light Green — Asymmetric Editorial Layout) */}
      {show('infrastructure') && (
      <section id="infrastructure" className="bg-botanical-green py-20 lg:py-28">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Editorial Asymmetric Media */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-4">
              <div className="sm:col-span-12 overflow-hidden rounded-xl border border-[#31552C]/12 shadow-sm bg-white">
                <img
                  src={images.warehousePallets}
                  alt="Representative agricultural export warehouse and palletized carton storage"
                  className="w-full h-[300px] sm:h-[360px] object-cover"
                  loading="lazy"
                />
              </div>
              <div className="sm:col-span-7 overflow-hidden rounded-xl border border-[#31552C]/12 bg-white">
                <img
                  src={images.warehouseInterior}
                  alt="Representative storage aisles and commercial inventory handling"
                  className="w-full h-[200px] object-cover"
                  loading="lazy"
                />
              </div>
              <div className="sm:col-span-5 overflow-hidden rounded-xl border border-[#31552C]/12 bg-white relative">
                <img
                  src={images.turmeric}
                  alt="Representative turmeric handling and quality check"
                  className="w-full h-[200px] object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-[#18231A]/45 flex items-end p-4">
                  <p className="text-[12px] font-medium text-[#F4F3E5]">
                    Representative imagery. Verified company facility photos pending confirmation.
                  </p>
                </div>
              </div>
            </div>

            {/* Capabilities Narrative */}
            <div className="lg:col-span-5">
              <p className="text-[12.5px] font-semibold uppercase tracking-[0.16em] text-[#31552C] mb-3">
                Operational Readiness
              </p>
              <h2 className="font-display text-[34px] sm:text-[42px] font-bold leading-[1.12] text-[#18231A]">
                Infrastructure That Supports Quality.
              </h2>
              <p className="mt-4 text-[15.5px] leading-relaxed text-[#60695D]">
                From sorting and grading to export-oriented packing and dispatch coordination, our
                operations framework supports consistent commercial supply. Specific facility
                addresses and verified capacities are shared upon company confirmation.
              </p>

              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {infrastructureCapabilities.map((cap) => (
                  <div
                    key={cap.title}
                    className="rounded-lg bg-[#F4F3E5] border border-[#31552C]/10 p-4"
                  >
                    <h3 className="font-display text-[15px] font-bold text-[#31552C]">
                      {cap.title}
                    </h3>
                    <p className="text-[13px] text-[#60695D] mt-1 leading-snug">{cap.desc}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <a
                  href="#enquiry"
                  className="inline-flex items-center gap-2 rounded-md bg-[#31552C] px-6 py-3.5 text-[14.5px] font-semibold text-[#F4F3E5] hover:bg-[#213b1e] transition-colors"
                >
                  View Infrastructure Details
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      )}

      {/* SECTION 08 — Full-Width Agricultural Banner */}
      {!onlySections && (
      <section className="relative h-[420px] sm:h-[460px] flex items-center justify-center overflow-hidden bg-[#18231A]">
        <img
          src={images.bannerFarmland}
          alt="Expansive Indian agricultural farmland under warm natural light"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#31552C]/72 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#18231A]/70 via-[#18231A]/30 to-[#18231A]/40" />

        <div className="relative z-10 mx-auto max-w-[900px] px-4 sm:px-6 text-center">
          <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#E9A044] mb-4">
            Global Agricultural Trade
          </p>
          <h2 className="font-display text-[34px] sm:text-[46px] lg:text-[52px] font-bold leading-[1.1] text-white">
            Rooted in Agriculture.
            <br />
            Focused on Global Trade.
          </h2>
          <p className="mt-4 text-[16.5px] sm:text-[18px] text-[#F4F3E5]/90 max-w-[600px] mx-auto">
            Building dependable business relationships through professional agricultural export
            solutions.
          </p>
          <div className="mt-8">
            <a
              href="#enquiry"
              className="inline-flex items-center gap-2 rounded-md bg-[#E9A044] px-7 py-3.5 text-[15px] font-semibold text-[#18231A] hover:bg-[#dfa042] transition-colors shadow-sm"
            >
              Partner With PR Enterprises
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
      )}

      {/* SECTION 09 — Quality & Compliance (Pure White) */}
      {show('quality') && (
      <section id="quality" className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-[12.5px] font-semibold uppercase tracking-[0.16em] text-[#789B42] mb-3">
                Standards &amp; Documentation
              </p>
              <h2 className="font-display text-[34px] sm:text-[42px] font-bold leading-[1.12] text-[#18231A]">
                Quality at Every Stage.
              </h2>
              <p className="mt-4 text-[16px] leading-relaxed text-[#60695D]">
                Every enquiry is handled with close attention to product selection, grading,
                produce handling, packaging suitability, and buyer-specific requirements.
              </p>
              <div className="mt-6 space-y-3">
                {[
                  'Product selection & visual inspection',
                  'Commercial grading & sizing alignment',
                  'Careful produce handling & packing standards',
                  'Export documentation & phytosanitary coordination',
                ].map((point) => (
                  <div key={point} className="flex items-start gap-3 text-[15px] text-[#18231A]">
                    <ShieldCheck className="w-5 h-5 text-[#789B42] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-xl bg-[#F4F3E5] border border-[#31552C]/12 p-6 sm:p-8">
                <div className="flex items-center justify-between gap-4 pb-5 mb-6 border-b border-[#31552C]/12">
                  <div>
                    <h3 className="font-display text-[20px] font-bold text-[#18231A]">
                      Certification &amp; Registration Slot
                    </h3>
                    <p className="text-[13.5px] text-[#60695D] mt-1">
                      Only verified registrations and authorized documents are displayed publicly.
                    </p>
                  </div>
                  <FileCheck2 className="w-8 h-8 text-[#31552C] shrink-0" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {complianceStandards.map((cert) => (
                    <div
                      key={cert.code}
                      className="rounded-lg bg-white border border-[#31552C]/12 p-4 flex flex-col justify-between"
                    >
                      <span className="font-display text-[17px] font-bold text-[#31552C]">
                        {cert.code}
                      </span>
                      <p className="text-[13.5px] font-medium text-[#18231A] mt-1.5">
                        {cert.label}
                      </p>
                      <span className="mt-3 inline-flex items-center text-[11px] font-semibold uppercase tracking-[0.06em] text-[#60695D] bg-[#E4EDCE]/70 px-2.5 py-1 rounded w-fit">
                        {cert.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      )}

      {/* SECTION 10 — Packaging & Logistics (Light Agricultural Green) */}
      {show('packaging') && (
      <section id="packaging" className="bg-botanical-green py-20 lg:py-28">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <p className="text-[12.5px] font-semibold uppercase tracking-[0.16em] text-[#31552C] mb-3">
                Export Preparation &amp; Dispatch
              </p>
              <h2 className="font-display text-[34px] sm:text-[42px] font-bold leading-[1.12] text-[#18231A]">
                Prepared for the Journey.
              </h2>
              <p className="mt-4 text-[16px] leading-relaxed text-[#60695D]">
                Packaging integrity and coordinated logistics protect agricultural freshness and
                commercial quality from Indian origins to destination markets.
              </p>

              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { icon: Package, label: 'Product-Specific Export Cartons' },
                  { icon: Layers, label: 'Custom & Bulk Spice Packaging' },
                  { icon: Truck, label: 'Palletized Dispatch Coordination' },
                  { icon: FileCheck2, label: 'Export Documentation Support' },
                  { icon: ThermometerSnowflake, label: 'Cold-Chain Where Applicable' },
                  { icon: Users, label: 'Buyer-Specific Packing Requests' },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex items-center gap-3 rounded-lg bg-[#F4F3E5] border border-[#31552C]/10 px-4 py-3.5"
                    >
                      <span className="h-9 w-9 rounded-md bg-[#E4EDCE] text-[#31552C] flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" />
                      </span>
                      <span className="text-[14px] font-semibold text-[#18231A]">{item.label}</span>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8">
                <a
                  href="#enquiry"
                  className="inline-flex items-center gap-2 rounded-md bg-[#31552C] px-6 py-3.5 text-[14.5px] font-semibold text-[#F4F3E5] hover:bg-[#213b1e] transition-colors"
                >
                  Explore Export Solutions
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-xl border border-[#31552C]/12 shadow-lg bg-white">
                <img
                  src={images.warehousePallets}
                  alt="Palletized export cartons and commercial warehouse dispatch"
                  className="w-full h-[380px] sm:h-[440px] object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      )}

      {/* SECTION 11 — Global Markets (Deep Forest Green) */}
      {show('global-markets') && (
      <section id="global-markets" className="bg-[#31552C] text-[#F4F3E5] py-20 lg:py-28">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <p className="text-[12.5px] font-semibold uppercase tracking-[0.16em] text-[#E9A044] mb-3">
                International Enquiries
              </p>
              <h2 className="font-display text-[34px] sm:text-[42px] font-bold leading-[1.12] text-white">
                Indian Agriculture.
                <br />
                Global Connections.
              </h2>
              <p className="mt-5 text-[16px] leading-relaxed text-[#E4EDCE]/88">
                PR Enterprises welcomes commercial B2B export enquiries from international
                importers, wholesale distributors, supermarket chains, and food processing
                companies.
              </p>
              <p className="mt-3 text-[14.5px] leading-relaxed text-[#E4EDCE]/75">
                Verified destination markets and active trade corridors will be published here as
                confirmed. Contact us directly to discuss import requirements for your region.
              </p>
              <div className="mt-8">
                <a
                  href="#enquiry"
                  className="inline-flex items-center gap-2 rounded-md bg-[#E9A044] px-6 py-3.5 text-[14.5px] font-semibold text-[#18231A] hover:bg-[#dfa042] transition-colors"
                >
                  Submit International Enquiry
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Clean Stylized Neutral World Map SVG (No fabricated routes or claims) */}
            <div className="lg:col-span-7">
              <div className="relative rounded-xl bg-[#213b1e]/75 border border-[#E4EDCE]/15 p-6 sm:p-8 overflow-hidden">
                <svg
                  viewBox="0 0 800 380"
                  className="w-full h-auto opacity-85"
                  fill="none"
                  aria-label="Neutral world map highlighting India as agricultural origin"
                >
                  {/* Subtle lat/long grid */}
                  {[80, 160, 240, 320].map((y) => (
                    <line key={y} x1="0" y1={y} x2="800" y2={y} stroke="#E4EDCE" strokeOpacity="0.08" />
                  ))}
                  {[160, 320, 480, 640].map((x) => (
                    <line key={x} x1={x} y1="0" x2={x} y2="380" stroke="#E4EDCE" strokeOpacity="0.08" />
                  ))}

                  {/* Simplified stylized continent silhouettes */}
                  <g fill="#789B42" fillOpacity="0.32" stroke="#E4EDCE" strokeOpacity="0.22" strokeWidth="1">
                    {/* North America */}
                    <path d="M60 75 L185 60 L225 100 L195 160 L150 185 L125 205 L95 160 L60 120 Z" />
                    {/* South America */}
                    <path d="M180 215 L235 225 L260 275 L220 345 L195 335 L175 265 Z" />
                    {/* Europe */}
                    <path d="M350 75 L435 65 L455 110 L415 135 L360 130 L345 105 Z" />
                    {/* Africa */}
                    <path d="M355 148 L435 145 L465 200 L445 290 L395 305 L365 240 L345 190 Z" />
                    {/* Asia */}
                    <path d="M445 65 L665 70 L700 135 L640 190 L570 200 L535 225 L485 195 L445 140 Z" />
                    {/* India highlight */}
                    <path
                      d="M525 165 L560 165 L550 220 L532 232 L516 198 Z"
                      fill="#E9A044"
                      fillOpacity="0.9"
                      stroke="#F4F3E5"
                      strokeWidth="1.2"
                    />
                    {/* Australia */}
                    <path d="M615 245 L700 245 L715 295 L655 315 L615 290 Z" />
                  </g>

                  {/* Origin pulse marker on India */}
                  <circle cx="536" cy="195" r="14" stroke="#E9A044" strokeOpacity="0.55" strokeWidth="1.5" />
                  <circle cx="536" cy="195" r="5" fill="#F4F3E5" />
                  <text
                    x="558"
                    y="199"
                    fill="#F4F3E5"
                    fontSize="13"
                    fontFamily="Manrope, sans-serif"
                    fontWeight="600"
                  >
                    India (Origin)
                  </text>
                </svg>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-[12.5px] text-[#E4EDCE]/80 border-t border-[#E4EDCE]/12 pt-4">
                  <span className="inline-flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#E9A044]" />
                    Origin Hub: India
                  </span>
                  <span>Market-specific export availability confirmed per enquiry</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      )}

      {/* SECTION 12 — Why Choose PR Enterprises (Natural Cream) */}
      {!onlySections && (
      <section className="bg-botanical-cream py-20 lg:py-28">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-[660px] mb-14">
            <p className="text-[12.5px] font-semibold uppercase tracking-[0.16em] text-[#789B42] mb-3">
              Commercial Advantage
            </p>
            <h2 className="font-display text-[34px] sm:text-[42px] lg:text-[46px] font-bold leading-[1.12] text-[#18231A]">
              A Business Partner You Can Grow With.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
            {whyChoosePoints.map((item) => (
              <div key={item.id} className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-xl bg-[#E4EDCE] border border-[#31552C]/12 text-[#31552C] flex items-center justify-center shrink-0">
                  {whyIcons[item.id]}
                </div>
                <div>
                  <h3 className="font-display text-[19px] font-bold text-[#18231A]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-[#60695D]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      )}
    </>
  );
};
