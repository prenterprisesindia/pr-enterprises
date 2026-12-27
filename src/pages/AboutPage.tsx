import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Globe2,
  MessageSquare,
  Handshake,
  Compass,
  Layers,
  ShieldCheck,
  PackageCheck,
  FileCheck2,
  MapPin,
  Building2,
} from 'lucide-react';
import { Link } from '../lib/router';
import {
  featuredProducts,
  whyChoosePoints,
  businessLocations,
} from '../data/siteData';
import { WorldExportMap } from '../components/WorldExportMap';

const whyIcons: Record<string, React.ReactNode> = {
  selection: <CheckCircle2 className="w-5 h-5" />,
  portfolio: <Layers className="w-5 h-5" />,
  buyer: <Compass className="w-5 h-5" />,
  coordination: <Globe2 className="w-5 h-5" />,
  transparency: <MessageSquare className="w-5 h-5" />,
  relationships: <Handshake className="w-5 h-5" />,
};

const buyerSegments = [
  {
    id: 'importers',
    label: 'International Importers',
    detail:
      'Consistent export-grade lots, phytosanitary coordination, and container-ready packing tailored to destination port standards.',
  },
  {
    id: 'wholesalers',
    label: 'Wholesale Distributors',
    detail:
      'Reliable seasonal continuity across grapes, pomegranates, onions, turmeric, and green chillies in commercial bulk volumes.',
  },
  {
    id: 'supermarkets',
    label: 'Supermarket Chains',
    detail:
      'Uniform sizing, careful visual sorting, and buyer-specified carton and punnet formats built for retail shelf presentation.',
  },
  {
    id: 'processors',
    label: 'Food Processors',
    detail:
      'Direct sourcing from Maharashtra agricultural belts for spices and fresh produce aligned with industrial processing specs.',
  },
  {
    id: 'domestic',
    label: 'Domestic Bulk Buyers',
    detail:
      'Structured B2B dispatch from Nashik, Sangli, and Manmad trading hubs with transparent lot updates and commercial terms.',
  },
];

const trustPillars = [
  {
    icon: <ShieldCheck className="w-5 h-5" />,
    title: 'Lot-Level Quality Inspection',
    description:
      'Every consignment is visually inspected for size, colour, freshness, and grade consistency before dispatch.',
  },
  {
    icon: <PackageCheck className="w-5 h-5" />,
    title: 'Export-Ready Packaging',
    description:
      'Product-specific cartons, ventilated boxes, mesh bags, and custom buyer branding coordinated per order.',
  },
  {
    icon: <FileCheck2 className="w-5 h-5" />,
    title: 'Documentation & Compliance',
    description:
      'Commercial invoices, packing lists, phytosanitary certificates, and applicable export paperwork handled with precision.',
  },
  {
    icon: <Building2 className="w-5 h-5" />,
    title: 'Direct Origin Coordination',
    description:
      'Grounded in Maharashtra’s primary growing belts to maintain clarity from farm-gate sourcing to port dispatch.',
  },
];

export const AboutPage: React.FC = () => {
  const [activeSegment, setActiveSegment] = useState(buyerSegments[0].id);
  const [activeHub, setActiveHub] = useState(businessLocations[0].id);

  const currentSegment =
    buyerSegments.find((s) => s.id === activeSegment) || buyerSegments[0];
  const currentHub =
    businessLocations.find((h) => h.id === activeHub) || businessLocations[0];

  return (
    <div className="bg-[#FFFFFF] text-[#111111]">
      {/* 1. Executive Company Hero */}
      <section className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10 pt-14 pb-16 lg:pt-20 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#142D20] mb-4">
              <span className="h-1.5 w-6 bg-[#C51E28] inline-block" />
              About PR Enterprises India
            </div>
            <h1 className="font-display text-[40px] sm:text-[54px] lg:text-[60px] font-bold leading-[1.03] tracking-[-0.03em] text-[#111111]">
              Indian Origins.
              <br />
              Global Outlook.
            </h1>
            <p className="mt-6 text-[16.5px] sm:text-[17.5px] leading-relaxed text-[#525852] max-w-[540px]">
              PR Enterprises is an Indian B2B agricultural export company connecting
              international importers and domestic bulk buyers with five focused
              agricultural commodities: <strong className="font-semibold text-[#111111]">Grapes, Pomegranates, Red Onions, Turmeric,</strong> and <strong className="font-semibold text-[#111111]">Green Chillies</strong>.
            </p>
            <p className="mt-3.5 text-[15.5px] leading-relaxed text-[#525852] max-w-[540px]">
              Our work is built on disciplined sourcing across Maharashtra, clear
              specification alignment, export-ready packing, and transparent
              communication from first enquiry to final dispatch.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/quote"
                className="inline-flex items-center gap-2 rounded-md bg-[#142D20] px-6 py-3.5 text-[14px] font-semibold text-white hover:bg-[#1e422f] transition-colors"
              >
                <span>Request a Business Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 border-b border-[#111111] pb-1 text-[14px] font-semibold text-[#111111] hover:text-[#142D20] hover:border-[#142D20] transition-colors"
              >
                <span>Explore 5-Product Portfolio</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-xl border border-[#111111]/10 bg-[#E4EBDD]">
              <img
                src="/images/hero-pomegranate.jpg"
                alt="Sunlit Indian pomegranate orchard cultivating export-grade produce"
                className="w-full h-[320px] sm:h-[420px] object-cover"
              />
              <div className="bg-white/95 backdrop-blur-sm border-t border-[#111111]/10 px-5 py-3.5 flex flex-wrap items-center justify-between gap-2 text-[12.5px]">
                <span className="font-semibold text-[#111111] flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#C51E28]" />
                  Maharashtra, India · Commercial B2B Export
                </span>
                <span className="text-[#525852]">
                  Fruits · Vegetables · Spices
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Commercial Mandate & Focused 5-Product Portfolio */}
      <section className="bg-[#E4EBDD] py-16 lg:py-20">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left: Who We Serve */}
            <div className="lg:col-span-6 bg-white rounded-xl p-6 sm:p-8 border border-[#142D20]/10 shadow-sm">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#142D20]">
                Commercial Focus
              </p>
              <h2 className="font-display text-[28px] sm:text-[32px] font-bold tracking-[-0.02em] text-[#111111] mt-2">
                Built Exclusively for B2B Trade.
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#525852]">
                Rather than spreading across dozens of unrelated commodities, PR
                Enterprises concentrates on five high-demand Indian agricultural
                products so buyers receive focused sourcing, grading, and execution.
              </p>

              <div className="mt-6">
                <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#525852] mb-3">
                  Select Buyer Profile
                </p>
                <div className="flex flex-wrap gap-2">
                  {buyerSegments.map((seg) => {
                    const active = seg.id === activeSegment;
                    return (
                      <button
                        key={seg.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setActiveSegment(seg.id)}
                        className={`rounded-full px-3.5 py-2 text-[13px] font-semibold transition-all ${
                          active
                            ? 'bg-[#142D20] text-white shadow-sm'
                            : 'bg-[#E4EBDD]/70 text-[#142D20] hover:bg-[#E4EBDD]'
                        }`}
                      >
                        {seg.label}
                      </button>
                    );
                  })}
                </div>
                <div className="mt-4 rounded-lg bg-[#E4EBDD]/45 border border-[#142D20]/10 p-4">
                  <p className="text-[13px] font-bold text-[#142D20]">
                    {currentSegment.label}
                  </p>
                  <p className="mt-1 text-[14px] leading-relaxed text-[#111111]/85">
                    {currentSegment.detail}
                  </p>
                </div>
              </div>
            </div>

            {/* Right: 5-Product Focus */}
            <div className="lg:col-span-6">
              <div className="flex items-end justify-between gap-4 mb-5">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#142D20]">
                    Dedicated Portfolio
                  </p>
                  <h2 className="font-display text-[26px] sm:text-[30px] font-bold tracking-[-0.02em] text-[#111111] mt-1">
                    Five Core Commodities.
                  </h2>
                </div>
                <Link
                  to="/products"
                  className="text-[13.5px] font-semibold text-[#142D20] hover:underline shrink-0"
                >
                  View All →
                </Link>
              </div>

              <div className="space-y-3">
                {featuredProducts.map((product) => (
                  <Link
                    key={product.id}
                    to={`/products/${product.id}`}
                    className="group flex items-center gap-4 rounded-xl bg-white p-3.5 border border-[#142D20]/10 hover:border-[#142D20]/35 hover:shadow-sm transition-all"
                  >
                    <img
                      src={product.image}
                      alt={product.imageAlt || product.name}
                      className="w-16 h-16 sm:w-18 sm:h-18 rounded-lg object-cover shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#142D20]/70">
                          {product.categoryLabel}
                        </span>
                      </div>
                      <h3 className="font-display text-[17px] font-bold text-[#111111] group-hover:text-[#142D20] transition-colors truncate">
                        {product.name}
                      </h3>
                      <p className="text-[13px] text-[#525852] line-clamp-2 mt-0.5 leading-snug">
                        {product.description}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#142D20] shrink-0 group-hover:translate-x-1 transition-transform" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Operational Trust & Handling Standards */}
      <section className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10 py-16 lg:py-20 border-b border-[#111111]/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="col-span-2 overflow-hidden rounded-xl border border-[#111111]/10">
              <img
                src="/images/hero-turmeric.jpg"
                alt="Freshly harvested golden Indian turmeric in agricultural field"
                className="w-full h-[250px] sm:h-[290px] object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-xl border border-[#111111]/10">
              <img
                src="/images/hero-onions.jpg"
                alt="Freshly harvested red onions in commercial wooden crates"
                className="w-full h-full min-h-[160px] object-cover"
              />
            </div>
            <div className="rounded-xl bg-[#142D20] text-white p-5 flex flex-col justify-between">
              <span className="text-[11px] uppercase tracking-[0.16em] text-[#E4EBDD]/75 font-bold">
                Trade Readiness
              </span>
              <div>
                <p className="font-display text-[20px] font-bold leading-snug">
                  Export Process &amp; Quality Standards
                </p>
                <Link
                  to="/quality"
                  className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#E4EBDD] hover:text-white"
                >
                  <span>Quality &amp; Compliance</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#142D20]">
              How We Earn Buyer Confidence
            </p>
            <h2 className="font-display text-[32px] sm:text-[40px] font-bold leading-[1.08] tracking-[-0.025em] text-[#111111] mt-2">
              Disciplined Execution at Every Stage.
            </h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-[#525852]">
              International buyers need predictability. Every stage—from crop
              selection and grading to export carton packing and trade
              documentation—is structured for commercial reliability.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {trustPillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-xl border border-[#111111]/10 p-5 bg-[#FFFFFF]"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#E4EBDD] text-[#142D20] mb-3.5">
                    {pillar.icon}
                  </span>
                  <h3 className="font-display text-[16.5px] font-bold text-[#111111]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#525852]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-5 text-[14px] font-semibold">
              <Link
                to="/infrastructure"
                className="inline-flex items-center gap-1.5 text-[#142D20] hover:underline"
              >
                <span>View Infrastructure</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/export-process"
                className="inline-flex items-center gap-1.5 text-[#111111] hover:text-[#142D20] hover:underline"
              >
                <span>Explore Export Process</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Regional Network & Global Reach (Deep Forest Green) */}
      <section className="bg-[#142D20] text-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#E4EBDD]/75 font-bold">
                Maharashtra Sourcing Footprint
              </p>
              <h2 className="font-display text-[32px] sm:text-[42px] font-bold leading-[1.08] tracking-[-0.025em] text-white mt-2">
                Rooted in India&apos;s Key Growing Belts.
              </h2>
              <p className="mt-4 text-[15.5px] leading-relaxed text-[#E4EBDD]/85 max-w-[540px]">
                Our regional coordination spans Maharashtra&apos;s core agricultural
                centers—connecting directly with grape, pomegranate, onion,
                turmeric, and chilli production zones.
              </p>

              {/* City Hub Switcher */}
              <div className="mt-6 flex flex-wrap gap-2">
                {businessLocations.map((loc) => {
                  const isActive = loc.id === activeHub;
                  return (
                    <button
                      key={loc.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveHub(loc.id)}
                      className={`rounded-full px-4 py-2 text-[13.5px] font-semibold transition-all ${
                        isActive
                          ? 'bg-white text-[#142D20]'
                          : 'bg-white/10 text-white hover:bg-white/20'
                      }`}
                    >
                      {loc.city}
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 rounded-xl bg-white/10 border border-white/15 p-5">
                <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                  <img
                    src={currentHub.image}
                    alt={`${currentHub.city}, ${currentHub.state}`}
                    className="w-full sm:w-28 h-24 rounded-lg object-cover shrink-0"
                  />
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.14em] text-[#E4EBDD]/75 font-bold">
                      {currentHub.hubType} · {currentHub.state}
                    </p>
                    <h3 className="font-display text-[20px] font-bold text-white mt-0.5">
                      {currentHub.city} — {currentHub.focus}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#E4EBDD]/85">
                      {currentHub.description}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link
                  to="/locations"
                  className="inline-flex items-center gap-2 rounded-md bg-white px-5 py-3 text-[14px] font-semibold text-[#142D20] hover:bg-[#E4EBDD] transition-colors"
                >
                  <span>Explore Business Locations</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/global-markets"
                  className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#E4EBDD] hover:text-white transition-colors"
                >
                  <span>Global Trade Enquiry</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-xl bg-[#E4EBDD] p-4 sm:p-6">
                <WorldExportMap />
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#142D20] font-medium px-1">
                  <span className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#C51E28] inline-block shrink-0" />
                    Origin Hub: Maharashtra, India
                  </span>
                  <span>International &amp; Domestic B2B Supply</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Six Reasons Buyers Trust PR Enterprises */}
      <section className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10 py-16 lg:py-20">
        <div className="max-w-[640px] mb-12">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#142D20]">
            Why PR Enterprises
          </p>
          <h2 className="font-display text-[32px] sm:text-[40px] font-bold leading-[1.08] tracking-[-0.025em] text-[#111111] mt-2">
            A Business Partner Built for Long-Term Trade.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyChoosePoints.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-[#111111]/10 bg-white p-6 hover:border-[#142D20]/30 transition-colors"
            >
              <span className="inline-flex h-10 w-10 rounded-lg bg-[#E4EBDD] text-[#142D20] items-center justify-center mb-4">
                {whyIcons[item.id]}
              </span>
              <h3 className="font-display text-[19px] font-bold text-[#111111]">
                {item.title}
              </h3>
              <p className="mt-2 text-[14.5px] text-[#525852] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Commercial CTA Band */}
      <section className="bg-[#E4EBDD] py-14">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#142D20]">
              Start a Commercial Partnership
            </p>
            <h2 className="font-display text-[28px] sm:text-[34px] font-bold tracking-[-0.02em] text-[#111111] mt-1">
              Discuss your next agricultural requirement.
            </h2>
            <p className="mt-1.5 text-[15px] text-[#525852]">
              Share your product specifications, packaging preferences, and destination details for a tailored quotation.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/quote"
              className="inline-flex items-center gap-2 rounded-md bg-[#142D20] px-6 py-3.5 text-[14px] font-semibold text-white hover:bg-[#1e422f] transition-colors"
            >
              <span>Request a Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-white border border-[#142D20]/20 px-6 py-3.5 text-[14px] font-semibold text-[#111111] hover:border-[#142D20] transition-colors"
            >
              <span>Contact Us</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
