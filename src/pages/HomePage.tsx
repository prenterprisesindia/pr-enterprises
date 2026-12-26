import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  MapPin,
  Package,
  Handshake,
} from 'lucide-react';
import { HeroSlider } from '../components/HeroSlider';
import { CategoryStrip } from '../components/CategoryStrip';
import { ExportJourney } from '../components/ExportJourney';
import { EnquiryAndFooter } from '../components/EnquiryAndFooter';
import { Link } from '../lib/router';
import {
  featuredProducts,
  businessLocations,
  images,
} from '../data/siteData';

const trustPillars = [
  {
    icon: Package,
    label: 'Portfolio Focus',
    value: '5 Core Exports',
    sub: 'Grapes, Pomegranates, Onions, Turmeric & Chillies',
  },
  {
    icon: MapPin,
    label: 'Origin Network',
    value: 'Maharashtra Hubs',
    sub: 'Nashik, Sangli, Manmad & additional regions',
  },
  {
    icon: ShieldCheck,
    label: 'Commercial Model',
    value: 'B2B Bulk & Export',
    sub: 'Aligned to importer & buyer specifications',
  },
  {
    icon: Handshake,
    label: 'Approach',
    value: 'Long-Term Trade',
    sub: 'Transparent communication from enquiry to dispatch',
  },
];

export const HomePage: React.FC = () => {
  return (
    <>
      {/* 1. Cinematic Full-Width Hero */}
      <HeroSlider />

      {/* 2. Architectural Trust Strip (Immediate Credibility) */}
      <section className="bg-[#213b1e] text-[#F4F3E5] border-b border-[#E4EDCE]/12">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 divide-y sm:divide-y-0 lg:divide-x divide-[#E4EDCE]/15">
            {trustPillars.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className={`flex items-start gap-3.5 ${idx > 0 ? 'pt-5 sm:pt-0 lg:pl-7' : ''}`}
                >
                  <span className="h-10 w-10 rounded-lg bg-[#E4EDCE]/12 border border-[#E4EDCE]/20 text-[#E9A044] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.14em] text-[#E4EDCE]/70 font-semibold">
                      {item.label}
                    </p>
                    <p className="font-display text-[17px] font-bold text-white mt-0.5">
                      {item.value}
                    </p>
                    <p className="text-[12.5px] text-[#E4EDCE]/75 mt-1 leading-snug">
                      {item.sub}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Signature 5-Product Quick Navigation Strip */}
      <CategoryStrip />

      {/* 4. Luxury Editorial Heritage Split */}
      <section className="bg-botanical-cream py-20 lg:py-28">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Layered Editorial Photography */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-6 relative pb-10 sm:pb-14"
            >
              <div className="overflow-hidden rounded-2xl border border-[#31552C]/12 shadow-xl shadow-[#18231A]/10 bg-[#E4EDCE]">
                <img
                  src={images.aboutFarm}
                  alt="Golden sunrise across Indian agricultural farmland"
                  className="w-full h-[380px] sm:h-[460px] object-cover"
                />
              </div>
              <div className="hidden sm:block absolute bottom-0 right-4 w-[240px] overflow-hidden rounded-xl border-4 border-[#F4F3E5] shadow-2xl bg-[#18231A]">
                <img
                  src={images.pomegranate}
                  alt="Ruby-red export pomegranate"
                  className="w-full h-[165px] object-cover"
                />
              </div>
              <div className="sm:hidden mt-4 rounded-xl bg-[#31552C] text-[#F4F3E5] p-5">
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#E9A044] font-semibold">
                  PR Enterprises · India
                </p>
                <p className="font-display text-[16px] font-semibold mt-1">
                  Focused B2B Export Supply
                </p>
              </div>
            </motion.div>

            {/* Editorial Copy */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-6 lg:pl-4"
            >
              <p className="text-[12.5px] font-semibold uppercase tracking-[0.18em] text-[#789B42] mb-4 flex items-center gap-3">
                <span className="h-[2px] w-8 bg-[#E9A044]" />
                Heritage &amp; Credibility
              </p>
              <h2 className="font-display text-[36px] sm:text-[46px] lg:text-[50px] font-bold leading-[1.08] text-[#18231A]">
                Indian Produce,
                <br />
                Presented for Global Trade.
              </h2>
              <p className="mt-6 text-[16.5px] leading-[1.75] text-[#60695D]">
                PR Enterprises connects international importers and domestic bulk buyers directly
                with India&apos;s finest agricultural regions — specializing strictly in{' '}
                <strong className="text-[#18231A]">
                  Grapes, Pomegranates, Onions, Turmeric, and Chillies
                </strong>
                .
              </p>
              <p className="mt-4 text-[16.5px] leading-[1.75] text-[#60695D]">
                Every commercial enquiry is handled with precision: disciplined product selection,
                transparent communication, and export-ready coordination tailored to buyer
                requirements.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-md bg-[#31552C] px-7 py-3.5 text-[14.5px] font-semibold text-[#F4F3E5] hover:bg-[#213b1e] transition-colors shadow-sm"
                >
                  Discover Our Company
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/quote"
                  className="inline-flex items-center gap-2 rounded-md border border-[#31552C]/25 bg-white px-7 py-3.5 text-[14.5px] font-semibold text-[#31552C] hover:bg-[#E4EDCE] transition-colors"
                >
                  Request a Quote
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. Cinematic Dark Editorial Showcase — Our 5 Signature Products ONLY */}
      <section className="bg-[#18231A] text-[#F4F3E5] py-22 lg:py-28">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-[660px]">
              <p className="text-[12.5px] font-semibold uppercase tracking-[0.18em] text-[#E9A044] mb-3 flex items-center gap-2.5">
                <span className="h-[2px] w-7 bg-[#E9A044]" />
                Curated Export Portfolio
              </p>
              <h2 className="font-display text-[36px] sm:text-[46px] font-bold leading-[1.1] text-white">
                Five Signature Products.
                <br />
                Uncompromising Focus.
              </h2>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-md border border-[#E4EDCE]/35 px-5 py-3 text-[14px] font-semibold text-[#E4EDCE] hover:bg-[#E4EDCE] hover:text-[#18231A] transition-colors shrink-0"
            >
              View Full Catalogue
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Balanced 3-over-2 Luxury Full-Bleed Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
            {featuredProducts.map((product, idx) => (
              <Link
                key={product.id}
                to={`/products/${product.id}`}
                className={`group relative overflow-hidden rounded-2xl border border-[#E4EDCE]/12 bg-[#213b1e] flex flex-col justify-end ${
                  idx < 3
                    ? 'lg:col-span-2 min-h-[380px] sm:min-h-[420px]'
                    : 'lg:col-span-3 min-h-[360px] sm:min-h-[400px]'
                }`}
              >
                <img
                  src={product.image}
                  alt={product.imageAlt}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f1711]/92 via-[#0f1711]/25 to-transparent" />

                <div className="relative z-10 p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-3 mb-1.5">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E9A044]">
                      {product.categoryLabel}
                    </span>
                    <span className="text-[11px] font-medium text-[#E4EDCE]/85">
                      Origin: {product.origin}
                    </span>
                  </div>
                  <h3 className="font-display text-[25px] sm:text-[28px] font-bold text-white leading-tight">
                    {product.name}
                  </h3>
                  <span className="mt-3 inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#E4EDCE] group-hover:text-[#E9A044] transition-colors">
                    Explore Specifications
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Regional Maharashtra Hubs Preview (White — Rich Photographic Cards) */}
      <section className="bg-white py-20 lg:py-26">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-[660px]">
              <p className="text-[12.5px] font-semibold uppercase tracking-[0.16em] text-[#789B42] mb-3 flex items-center gap-2">
                <span className="h-[2px] w-6 bg-[#789B42]" />
                Regional Presence
              </p>
              <h2 className="font-display text-[34px] sm:text-[42px] font-bold text-[#18231A] leading-tight">
                Rooted in Maharashtra&apos;s Finest Agri Belts.
              </h2>
              <p className="mt-3 text-[15.5px] text-[#60695D] leading-relaxed">
                Operating across strategic sourcing and dispatch hubs so international and domestic
                buyers get fresh produce directly from its core growing regions.
              </p>
            </div>
            <Link
              to="/locations"
              className="inline-flex items-center gap-2 rounded-md bg-[#31552C] px-5 py-3 text-[14px] font-semibold text-[#F4F3E5] hover:bg-[#213b1e] transition-colors shrink-0"
            >
              Open Interactive Maps
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {businessLocations.map((loc) => (
              <Link
                key={loc.id}
                to="/locations"
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#31552C]/12 bg-botanical-cream hover:border-[#789B42]/60 hover:shadow-xl transition-all duration-300"
              >
                <div className="relative h-[210px] overflow-hidden bg-[#18231A]">
                  <img
                    src={loc.image}
                    alt={`${loc.city} agricultural export hub`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#18231A]/85 via-[#18231A]/25 to-transparent" />
                  <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#F4F3E5]/95 backdrop-blur-sm px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#31552C]">
                    <MapPin className="w-3.5 h-3.5 text-[#789B42]" />
                    {loc.hubType}
                  </span>
                  <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-2">
                    <div>
                      <h3 className="font-display text-[26px] font-bold text-white leading-none">
                        {loc.city}
                      </h3>
                      <p className="text-[12.5px] text-[#E4EDCE]/90 mt-1">{loc.state}</p>
                    </div>
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <p className="text-[14.5px] leading-relaxed text-[#60695D] flex-1">
                    {loc.description}
                  </p>
                  <div className="mt-5 pt-4 border-t border-[#31552C]/12 flex items-center justify-between gap-3">
                    <span className="text-[12.5px] font-semibold text-[#31552C]">
                      {loc.focus}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#789B42] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-6 rounded-xl bg-[#E4EDCE]/60 border border-[#31552C]/12 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[13.5px] text-[#31552C]">
            <span>
              <strong>+ Additional Locations:</strong> We also coordinate sourcing across nearby
              agricultural belts in Maharashtra &amp; India.
            </span>
            <Link to="/locations" className="font-semibold underline underline-offset-4 hover:text-[#18231A] shrink-0">
              View All Locations →
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Interactive Luxury 6-Stage Export Journey */}
      <ExportJourney />

      {/* 8. Interactive 2-Step Commercial Buyer Enquiry Form */}
      <EnquiryAndFooter prefilledProduct="" hideFooter />

      {/* 9. Cinematic Final Partnership Banner */}
      <section className="relative py-28 sm:py-32 overflow-hidden bg-[#18231A]">
        <img
          src={images.bannerFarmland}
          alt="Golden sunrise across fertile Indian farmland"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#121c14]/90 via-[#31552C]/72 to-[#121c14]/65" />
        <div className="relative z-10 mx-auto max-w-[860px] px-4 text-center">
          <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#E9A044] mb-4">
            Partner With PR Enterprises
          </p>
          <h2 className="font-display text-[36px] sm:text-[50px] font-bold text-white leading-[1.08]">
            Your Next Business Partnership
            <br />
            Starts Here.
          </h2>
          <p className="mt-5 text-[16.5px] sm:text-[18px] text-[#E4EDCE]/90 max-w-[580px] mx-auto">
            Direct B2B quotations for Grapes, Pomegranates, Onions, Turmeric, and Chillies from
            India.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              to="/quote"
              className="inline-flex items-center gap-2 rounded-md bg-[#E9A044] px-8 py-4 text-[15px] font-semibold text-[#18231A] hover:bg-[#dfa042] transition-colors shadow-lg"
            >
              Request a Quote <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/faq"
              className="inline-flex items-center gap-2 rounded-md border border-[#E4EDCE]/50 bg-[#18231A]/30 backdrop-blur-sm px-8 py-4 text-[15px] font-semibold text-[#F4F3E5] hover:bg-[#E4EDCE] hover:text-[#18231A] transition-colors"
            >
              Explore Buyer FAQ
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
