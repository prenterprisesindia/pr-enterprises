import React from 'react';
import {
  ArrowRight,
  MapPin,
  ShieldCheck,
  Package,
  Truck,
  Layers,
  FileCheck2,
  CheckCircle2,
  XCircle,
  Sprout,
} from 'lucide-react';
import { Link } from '../lib/router';
import { businessLocations } from '../data/siteData';

const originToDestinationSteps = [
  {
    num: '01',
    title: 'Origin Farm Sourcing',
    subtitle: 'Nashik · Sangli · Manmad',
    desc: 'Direct harvest-aligned procurement from Maharashtra’s established grape, pomegranate, onion, turmeric, and chilli belts.',
    icon: Sprout,
  },
  {
    num: '02',
    title: 'Sorting & Visual Grading',
    subtitle: 'Uniform Sizing & Colour',
    desc: 'Manual and table sorting to separate export-grade produce by diameter, weight, colour, and maturity.',
    icon: Layers,
  },
  {
    num: '03',
    title: 'Quality & Spec Inspection',
    subtitle: 'Pre-Packing Checkpoints',
    desc: 'Lot-level checks for freshness, stem/skin integrity, moisture levels (for spices), and buyer tolerances.',
    icon: ShieldCheck,
  },
  {
    num: '04',
    title: 'Export Packaging & Labelling',
    subtitle: 'Product-Matched Protection',
    desc: 'Ventilated cartons and punnets for fruits; breathable mesh/leno sacks for onions; moisture-safe sacks for turmeric & chillies.',
    icon: Package,
  },
  {
    num: '05',
    title: 'Paperwork & Customs Prep',
    subtitle: 'Complete Trade Documentation',
    desc: 'Commercial invoice, packing list, phytosanitary certificate, certificate of origin, and applicable board registrations.',
    icon: FileCheck2,
  },
  {
    num: '06',
    title: 'Storage & Port Dispatch',
    subtitle: 'Cold-Chain & Dry Containers',
    desc: 'Staged holding, palletization, and scheduled loading into reefer or dry containers toward destination ports.',
    icon: Truck,
  },
];

const mixedInfrastructureGallery = [
  {
    src: '/images/prod-pomegranates.jpg',
    title: 'Fresh Pomegranates Grading',
    tag: 'Fruits · Count & Colour Sorting',
    desc: 'Cushioned export cartons with individual fruit protection for long-haul transit.',
  },
  {
    src: '/images/prod-onions.jpg',
    title: 'Red Onions Bulk Staging',
    tag: 'Vegetables · Cured & Mesh-Packed',
    desc: 'Breathable mesh and leno bags prepared across Nashik and Manmad trading hubs.',
  },
  {
    src: '/images/prod-turmeric.jpg',
    title: 'Sangli Turmeric Handling',
    tag: 'Spices · Moisture-Protected Sacks',
    desc: 'Clean sorting and moisture-safe PP woven or kraft packaging for whole and ground lots.',
  },
  {
    src: '/images/prod-chillies.jpg',
    title: 'Green Chillies Selection',
    tag: 'Spices · Stem & Freshness Check',
    desc: 'Carefully sorted fresh green chillies packed in ventilated cartons for rapid dispatch.',
  },
  {
    src: '/images/prod-grapes.jpg',
    title: 'Green Grapes Packhouse Line',
    tag: 'Fruits · Pre-Cooled & Punneted',
    desc: 'Bunch trimming, berry sizing, and ventilated carton packing for reefer shipments.',
  },
  {
    src: '/images/infra-facility.jpg',
    title: 'Palletized Warehouse & Dispatch',
    tag: 'Logistics · Port-Ready Staging',
    desc: 'Organized pallet stacking, net-weight verification, and scheduled container loading.',
  },
];

const paperworkItems = [
  {
    title: 'Commercial Invoice & Packing List',
    detail:
      'Itemized HS codes, net/gross weights, carton counts, and buyer consignee details for smooth customs valuation.',
  },
  {
    title: 'Phytosanitary Certificate',
    detail:
      'Plant health clearance confirming agricultural consignments meet importing country biosecurity standards.',
  },
  {
    title: 'Certificate of Origin',
    detail:
      'Official origin verification establishing Indian agricultural provenance for preferential or standard customs tariffs.',
  },
  {
    title: 'Bill of Lading / Airway Bill',
    detail:
      'Carrier transport documentation issued upon container gate-in or air cargo handover for destination release.',
  },
  {
    title: 'APEDA / IEC / FSSAI / Spices Board',
    detail:
      'Applicable Indian export registration references coordinated cleanly based on commodity category and buyer need.',
  },
  {
    title: 'Buyer-Specific Lab / Inspection Reports',
    detail:
      'Optional third-party pre-shipment inspection or residue/moisture checks arranged when specified in the order.',
  },
];

const exportDos = [
  'Grade and separate every lot strictly by size, colour, and maturity before packing.',
  'Use ventilated, export-strength corrugated cartons for fresh fruits and breathable mesh/woven sacks for onions & spices.',
  'Verify destination country import rules and phytosanitary requirements prior to container loading.',
  'Maintain clean, dry staging areas and pre-cooling coordination for temperature-sensitive produce.',
  'Cross-check net weights, carton labelling, and shipping marks against the Packing List.',
];

const exportDonts = [
  'Do not mix different grades, harvests, or moisture levels inside the same export lot.',
  'Do not pack un-cured onions or damp spices that can deteriorate during sea transit.',
  'Do not skip pre-shipment visual inspection or load damaged, under-strength cartons.',
  'Do not dispatch consignments without confirmed consignee details and complete customs paperwork.',
  'Do not compromise cold-chain or ventilation airflow inside reefer and dry containers.',
];

export const InfrastructurePage: React.FC = () => {
  return (
    <div className="bg-[#FFFFFF] text-[#111111]">
      {/* 1. Split Hero with Multi-Product Visual Mosaic */}
      <section className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10 pt-14 pb-16 lg:pt-20 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2 text-[12.5px] text-[#525852] mb-5">
              <Link to="/" className="hover:text-[#142D20]">
                Home
              </Link>
              <span>/</span>
              <span className="text-[#111111] font-medium">Infrastructure</span>
            </div>

            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#142D20] mb-4">
              <span className="h-1.5 w-6 bg-[#C51E28] inline-block" />
              Infrastructure &amp; Operations
            </div>
            <h1 className="font-display text-[40px] sm:text-[54px] font-bold leading-[1.04] tracking-[-0.03em] text-[#111111]">
              From Origin to Destination.
            </h1>
            <p className="mt-5 text-[16.5px] leading-relaxed text-[#525852] max-w-[540px]">
              A transparent, easy-to-follow operational framework covering farm-belt
              sourcing, sorting, quality inspection, commodity-specific packing,
              export paperwork, and dispatch across all five PR Enterprises products.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/quote"
                className="inline-flex items-center gap-2 rounded-md bg-[#142D20] px-6 py-3.5 text-[14px] font-semibold text-white hover:bg-[#1e422f] transition-colors"
              >
                <span>Request Export Quotation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/export-solutions"
                className="inline-flex items-center gap-2 border-b border-[#111111] pb-1 text-[14px] font-semibold text-[#111111] hover:text-[#142D20] hover:border-[#142D20] transition-colors"
              >
                <span>View Export Solutions</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Mixed Commodity & Facility Visual Mosaic */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-3.5">
            <div className="overflow-hidden rounded-xl border border-[#111111]/10">
              <img
                src="/images/infra-facility.jpg"
                alt="Palletized agricultural export warehouse staging"
                className="w-full h-[180px] sm:h-[205px] object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-xl border border-[#111111]/10">
              <img
                src="/images/prod-pomegranates.jpg"
                alt="Fresh Indian pomegranates prepared for export"
                className="w-full h-[180px] sm:h-[205px] object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-xl border border-[#111111]/10">
              <img
                src="/images/prod-onions.jpg"
                alt="Fresh red onions sorted for commercial trade"
                className="w-full h-[180px] sm:h-[205px] object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-xl border border-[#111111]/10">
              <img
                src="/images/prod-turmeric.jpg"
                alt="Golden Indian turmeric spice prepared for bulk packing"
                className="w-full h-[180px] sm:h-[205px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Easy-to-Understand Origin to Destination Flow (#E4EBDD) */}
      <section className="bg-[#E4EBDD] py-16 lg:py-20">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-[680px] mb-12">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#142D20]">
              Step-by-Step Operational Flow
            </p>
            <h2 className="font-display text-[32px] sm:text-[40px] font-bold leading-[1.08] tracking-[-0.025em] text-[#111111] mt-2">
              How Every Consignment Moves From Farm to Port.
            </h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-[#525852]">
              Six clear stages ensure buyers have full visibility from Maharashtra
              harvest procurement to customs-ready container dispatch.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {originToDestinationSteps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.num}
                  className="rounded-xl bg-white border border-[#142D20]/10 p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#E4EBDD] text-[#142D20]">
                        <Icon className="w-5 h-5" />
                      </span>
                      <span className="text-[11px] font-bold tracking-[0.14em] text-[#C51E28]">
                        STAGE {step.num}
                      </span>
                    </div>
                    <h3 className="font-display text-[20px] font-bold text-[#111111]">
                      {step.title}
                    </h3>
                    <p className="text-[12.5px] font-semibold text-[#142D20] mt-0.5">
                      {step.subtitle}
                    </p>
                    <p className="mt-2.5 text-[14px] leading-relaxed text-[#525852]">
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Commodity-Specific Handling Across All 5 Products + Warehouse (#FFFFFF) */}
      <section className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10 py-16 lg:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#142D20]">
              Multi-Commodity Handling
            </p>
            <h2 className="font-display text-[32px] sm:text-[40px] font-bold leading-[1.08] tracking-[-0.025em] text-[#111111] mt-2">
              Dedicated Packing &amp; Staging for Every Product.
            </h2>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#142D20] hover:underline shrink-0"
          >
            <span>Explore All 5 Products</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mixedInfrastructureGallery.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-[#111111]/10 overflow-hidden bg-white flex flex-col"
            >
              <div className="h-[220px] overflow-hidden bg-[#E4EBDD]">
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#142D20]">
                    {item.tag}
                  </p>
                  <h3 className="font-display text-[19px] font-bold text-[#111111] mt-1">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[14px] text-[#525852] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Complete Export Paperwork & Compliance Guide (#142D20) */}
      <section className="bg-[#142D20] text-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#E4EBDD]/75">
                Paperwork &amp; Trade Compliance
              </p>
              <h2 className="font-display text-[32px] sm:text-[42px] font-bold leading-[1.08] text-white mt-2">
                Clear Documentation for Hassle-Free Clearance.
              </h2>
            </div>
            <p className="lg:col-span-5 text-[15px] leading-relaxed text-[#E4EBDD]/85">
              Every international shipment is backed by accurate commercial,
              phytosanitary, and origin paperwork aligned with destination port
              requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {paperworkItems.map((doc) => (
              <div
                key={doc.title}
                className="rounded-xl bg-white/10 border border-white/15 p-6"
              >
                <FileCheck2 className="w-5 h-5 text-[#E4EBDD] mb-3" />
                <h3 className="font-display text-[18px] font-bold text-white">
                  {doc.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#E4EBDD]/85">
                  {doc.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Export Do's & Don'ts (#E4EBDD) */}
      <section className="bg-[#E4EBDD] py-16 lg:py-20">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-[680px] mb-10">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#142D20]">
              Operational Discipline
            </p>
            <h2 className="font-display text-[32px] sm:text-[40px] font-bold leading-[1.08] tracking-[-0.025em] text-[#111111] mt-2">
              Export Handling Do&apos;s &amp; Don&apos;ts.
            </h2>
            <p className="mt-2.5 text-[15px] text-[#525852]">
              Practical quality and packing standards we follow on every commercial order
              to protect shelf life and buyer confidence.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Do's */}
            <div className="rounded-xl bg-white border border-[#142D20]/15 p-6 sm:p-8">
              <div className="flex items-center gap-2.5 pb-4 border-b border-[#111111]/10">
                <span className="h-8 w-8 rounded-full bg-[#142D20] text-white flex items-center justify-center">
                  <CheckCircle2 className="w-4 h-4" />
                </span>
                <h3 className="font-display text-[22px] font-bold text-[#142D20]">
                  Do&apos;s — Quality Standards We Follow
                </h3>
              </div>
              <ul className="mt-5 space-y-3.5">
                {exportDos.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#142D20] shrink-0 mt-1" />
                    <span className="text-[14.5px] leading-relaxed text-[#111111]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Don'ts */}
            <div className="rounded-xl bg-white border border-[#C51E28]/20 p-6 sm:p-8">
              <div className="flex items-center gap-2.5 pb-4 border-b border-[#111111]/10">
                <span className="h-8 w-8 rounded-full bg-[#C51E28] text-white flex items-center justify-center">
                  <XCircle className="w-4 h-4" />
                </span>
                <h3 className="font-display text-[22px] font-bold text-[#C51E28]">
                  Don&apos;ts — Practices We Strictly Avoid
                </h3>
              </div>
              <ul className="mt-5 space-y-3.5">
                {exportDonts.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <XCircle className="w-4 h-4 text-[#C51E28] shrink-0 mt-1" />
                    <span className="text-[14.5px] leading-relaxed text-[#111111]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Maharashtra Regional Hubs + CTA (#FFFFFF) */}
      <section className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10 py-16 lg:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#142D20]">
              Regional Coordination
            </p>
            <h2 className="font-display text-[30px] sm:text-[38px] font-bold text-[#111111] mt-1">
              Connected Across Maharashtra.
            </h2>
          </div>
          <Link
            to="/locations"
            className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#142D20] hover:underline"
          >
            <span>View Interactive Hub Maps</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {businessLocations.map((loc) => (
            <div
              key={loc.id}
              className="rounded-xl border border-[#111111]/10 bg-white overflow-hidden flex flex-col"
            >
              <img
                src={loc.image}
                alt={`${loc.city}, ${loc.state}`}
                className="w-full h-[180px] object-cover"
              />
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#C51E28]">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{loc.hubType}</span>
                  </div>
                  <h3 className="font-display text-[21px] font-bold text-[#111111] mt-1">
                    {loc.city}
                  </h3>
                  <p className="text-[13px] font-semibold text-[#142D20] mt-0.5">
                    {loc.focus}
                  </p>
                  <p className="mt-2 text-[13.5px] text-[#525852] leading-relaxed">
                    {loc.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-xl bg-[#142D20] text-white p-7 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#E4EBDD]/75 font-bold">
              Facility &amp; Trade Verification
            </p>
            <h3 className="font-display text-[26px] sm:text-[32px] font-bold text-white mt-1">
              Need packing specs or shipment coordination details?
            </h3>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/quote"
              className="inline-flex items-center gap-2 rounded-md bg-white px-6 py-3.5 text-[14px] font-semibold text-[#142D20] hover:bg-[#E4EBDD] transition-colors"
            >
              <span>Request a Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-md border border-white/25 px-6 py-3.5 text-[14px] font-semibold text-white hover:bg-white/10 transition-colors"
            >
              <span>Contact Us</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
