import React, { useState } from 'react';
import {
  ArrowRight,
  ShieldCheck,
  FileCheck2,
  Package,
  Truck,
  ThermometerSnowflake,
  Layers,
  MapPin,
  Phone,
  Mail,
  MessageSquare,
  Sprout,
  FileText,
  CheckCircle2,
  Globe2,
} from 'lucide-react';
import { Link } from '../lib/router';
import { WorldExportMap } from '../components/WorldExportMap';
import {
  siteConfig,
  businessLocations,
  complianceStandards,
  featuredProducts,
} from '../data/siteData';

/* 1. Quality & Compliance — /quality */
export const QualityPage: React.FC = () => (
  <div className="bg-[#FFFFFF] text-[#111111]">
    <section className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10 pt-16 pb-14 border-b border-[#111111]/10">
      <p className="eyebrow mb-3">Standards &amp; Documentation</p>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        <h1 className="lg:col-span-7 font-display text-[40px] sm:text-[54px] font-bold leading-[1.04] tracking-[-0.03em]">
          Quality at Every Stage.
        </h1>
        <p className="lg:col-span-5 text-[16px] leading-relaxed text-[#525852]">
          Every commercial order follows disciplined selection, visual grading, produce handling,
          and documentation checks prior to export dispatch.
        </p>
      </div>
    </section>

    <section className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10 py-18">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          { num: '01', title: 'Lot Selection', desc: 'Harvest-aligned selection matched to commercial buyer standards.' },
          { num: '02', title: 'Visual Grading', desc: 'Consistent sorting and sizing prior to packaging stage.' },
          { num: '03', title: 'Handling Checks', desc: 'Careful produce handling across fresh fruits, vegetables, and spices.' },
          { num: '04', title: 'Trade Paperwork', desc: 'Applicable export and phytosanitary documentation per shipment.' },
        ].map((step) => (
          <div key={step.num} className="border-t border-[#111111]/15 pt-5">
            <span className="text-[11px] font-bold tracking-[0.14em] text-[#C51E28]">{step.num}</span>
            <h2 className="mt-2 font-display text-[20px] font-bold text-[#111111]">{step.title}</h2>
            <p className="mt-2 text-[14.5px] text-[#525852] leading-relaxed">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>

    <section className="bg-[#E4EBDD] py-18">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="eyebrow mb-2">Registrations</p>
            <h2 className="font-display text-[30px] sm:text-[38px] font-bold text-[#111111]">
              Verification &amp; Compliance Slots
            </h2>
          </div>
          <p className="text-[13px] text-[#525852] max-w-[360px]">
            Only verified certificates and authorized documents are displayed publicly.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {complianceStandards.map((cert) => (
            <div key={cert.code} className="bg-[#FFFFFF] p-5 border-t-2 border-[#142D20]">
              <FileCheck2 className="w-5 h-5 text-[#142D20] mb-3" />
              <p className="font-display text-[17px] font-bold text-[#111111]">{cert.code}</p>
              <p className="text-[13px] text-[#525852] mt-1">{cert.label}</p>
              <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.1em] text-[#C51E28]">
                {cert.status}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

/* 2. Packaging — /packaging */
export const PackagingPage: React.FC = () => (
  <div className="bg-[#FFFFFF] text-[#111111]">
    <section className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10 py-16 lg:py-22">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5">
          <p className="eyebrow mb-3">Export Packaging</p>
          <h1 className="font-display text-[40px] sm:text-[52px] font-bold leading-[1.05] tracking-[-0.03em]">
            Packed for Global Transit.
          </h1>
          <p className="mt-5 text-[16px] leading-relaxed text-[#525852]">
            Appropriate packaging preserves agricultural integrity from origin to destination. Exact
            carton weights, bag specifications, and private-label requests are aligned with each
            buyer order.
          </p>
          <Link
            to="/quote"
            className="mt-8 inline-flex items-center gap-2 rounded-md bg-[#142D20] px-6 py-3 text-[14px] font-semibold text-white hover:bg-[#0e2017] transition-colors"
          >
            <span>Discuss Packaging Requirements</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="lg:col-span-7">
          <img
            src="/images/hero-onions.jpg"
            alt="Fresh red onions packed in commercial wooden export crates"
            className="w-full h-[380px] sm:h-[440px] object-cover"
          />
        </div>
      </div>
    </section>

    <section className="border-t border-[#111111]/10 bg-[#FFFFFF] py-18">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10 grid grid-cols-1 md:grid-cols-3 gap-10">
        {[
          { icon: Package, title: 'Fresh Fruit Packing', desc: 'Ventilated export cartons and protective liners tailored for grapes and pomegranates.' },
          { icon: Layers, title: 'Bulk Vegetable & Spice Packing', desc: 'Durable mesh or woven agricultural sacks for red onions, turmeric, and green chillies.' },
          { icon: ShieldCheck, title: 'Custom Buyer Specs', desc: 'Private labelling, carton counts, and palletization aligned to destination requirements.' },
        ].map(({ icon: Icon, title, desc }) => (
          <div key={title} className="border-t border-[#111111]/15 pt-6">
            <Icon className="w-5 h-5 text-[#142D20] mb-3" />
            <h2 className="font-display text-[20px] font-bold text-[#111111]">{title}</h2>
            <p className="mt-2 text-[14.5px] leading-relaxed text-[#525852]">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  </div>
);

/* 3. Logistics — /logistics */
export const LogisticsPage: React.FC = () => (
  <div className="bg-[#FFFFFF] text-[#111111]">
    <section className="bg-[#142D20] text-white py-20 lg:py-26">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
        <div className="lg:col-span-7">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#E4EBDD]/75 mb-3">
            Logistics &amp; Dispatch
          </p>
          <h1 className="font-display text-[40px] sm:text-[54px] font-bold leading-[1.04] tracking-[-0.03em] text-white">
            Coordinated From India to Port.
          </h1>
        </div>
        <p className="lg:col-span-5 text-[16px] leading-relaxed text-[#E4EBDD]/85">
          Structured dispatch planning aligned with product shelf life, packaging type, freight
          mode, and destination clearance requirements.
        </p>
      </div>
    </section>

    <section className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10 py-18">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {[
          { icon: Truck, title: 'Regional Dispatch', desc: 'Aggregation and loading coordination across Maharashtra agricultural hubs including Nashik, Sangli, and Manmad.' },
          { icon: ThermometerSnowflake, title: 'Cold-Chain Readiness', desc: 'Temperature-controlled transit options coordinated where required by product category and destination.' },
          { icon: FileText, title: 'Export Documentation', desc: 'Commercial invoices, packing lists, and phytosanitary documentation aligned prior to shipment.' },
        ].map(({ icon: Icon, title, desc }) => (
          <div key={title} className="border-t border-[#111111]/15 pt-6">
            <Icon className="w-5 h-5 text-[#142D20] mb-3" />
            <h2 className="font-display text-[20px] font-bold text-[#111111]">{title}</h2>
            <p className="mt-2 text-[14.5px] leading-relaxed text-[#525852]">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  </div>
);

/* 4. Global Markets — /global-markets */
export const GlobalMarketsPage: React.FC = () => (
  <div className="bg-[#FFFFFF] text-[#111111]">
    <section className="bg-[#E4EBDD] py-18 lg:py-24">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5">
          <p className="eyebrow mb-3">International Trade</p>
          <h1 className="font-display text-[40px] sm:text-[52px] font-bold leading-[1.05] tracking-[-0.03em]">
            Indian Origin. Global Enquiries.
          </h1>
          <p className="mt-5 text-[16px] leading-relaxed text-[#525852]">
            PR Enterprises welcomes commercial B2B export enquiries from international importers,
            distributors, supermarket chains, and food processors. Verified market presence is
            published only as confirmed.
          </p>
          <Link
            to="/quote"
            className="mt-8 inline-flex items-center gap-2 rounded-md bg-[#142D20] px-6 py-3 text-[14px] font-semibold text-white hover:bg-[#0e2017] transition-colors"
          >
            <span>Submit International Enquiry</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="lg:col-span-7">
          <WorldExportMap />
          <p className="mt-2 text-[11.5px] text-[#525852] flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#C51E28]" />
            Origin: Maharashtra, India · Destination eligibility confirmed per enquiry
          </p>
        </div>
      </div>
    </section>
  </div>
);

/* 5. Export Process — /export-solutions & /export-process */
export const ExportProcessPage: React.FC = () => {
  const steps = [
    {
      num: '01',
      icon: MessageSquare,
      title: 'Buyer Enquiry',
      desc: 'Confirm product, grade, volume, packaging format, and target destination.',
      deliverable: 'Commercial specification alignment & tailored quotation.',
      buyerInput: 'Product name, required quantity, packaging preference, destination port/city.',
      checkpoint: 'Requirement feasibility & seasonal availability verification.',
    },
    {
      num: '02',
      icon: Sprout,
      title: 'Product Sourcing',
      desc: 'Coordinate procurement across established Maharashtra agricultural belts.',
      deliverable: 'Direct lot allocation from Nashik, Sangli, or Manmad sourcing hubs.',
      buyerInput: 'Confirmed order schedule and preferred crop grade.',
      checkpoint: 'Farm-gate freshness, maturity, and lot uniformity review.',
    },
    {
      num: '03',
      icon: ShieldCheck,
      title: 'Quality Inspection',
      desc: 'Visual grading, sizing, and specification verification prior to packing.',
      deliverable: 'Sorted and graded produce aligned to agreed buyer parameters.',
      buyerInput: 'Size, colour, or form tolerances specified in order.',
      checkpoint: 'Pre-packing visual, sizing, and defect-removal inspection.',
    },
    {
      num: '04',
      icon: Package,
      title: 'Processing & Packaging',
      desc: 'Export cartons, ventilated crates, or bulk sacks matched to buyer specs.',
      deliverable: 'Palletized, labelled, and transit-ready export consignments.',
      buyerInput: 'Carton/bag weights, ventilation needs, and private-label artwork if any.',
      checkpoint: 'Net weight verification, box strength, and pallet stability check.',
    },
    {
      num: '05',
      icon: FileText,
      title: 'Documentation',
      desc: 'Applicable trade, commercial, and phytosanitary documentation.',
      deliverable: 'Complete export documentation set prepared for customs clearance.',
      buyerInput: 'Consignee details, import permit requirements, and port instructions.',
      checkpoint: 'Cross-verification of invoice, packing list, and regulatory certificates.',
    },
    {
      num: '06',
      icon: Truck,
      title: 'Shipment Coordination',
      desc: 'Scheduled loading and handover to freight and logistics partners.',
      deliverable: 'Timely container or cargo dispatch toward destination port.',
      buyerInput: 'Preferred Incoterms, freight forwarder details, or cold-chain instructions.',
      checkpoint: 'Loading supervision, seal confirmation, and dispatch update.',
    },
  ];

  const [activeStep, setActiveStep] = useState('01');
  const [activeProductId, setActiveProductId] = useState(featuredProducts[0].id);

  const currentStep = steps.find((s) => s.num === activeStep) || steps[0];
  const currentProduct =
    featuredProducts.find((p) => p.id === activeProductId) || featuredProducts[0];

  const commodityHandling: Record<
    string,
    { belt: string; packing: string; transit: string }
  > = {
    grapes: {
      belt: 'Nashik & Sangli Vineyard Belts, Maharashtra',
      packing: 'Ventilated export cartons / punnets with protective liners',
      transit: 'Pre-cooled & temperature-controlled reefer coordination where required',
    },
    pomegranates: {
      belt: 'Maharashtra Orchard Sourcing Zones',
      packing: 'Cushioned corrugated export cartons graded by fruit count & weight',
      transit: 'Ventilated or temperature-managed transit aligned to destination',
    },
    onions: {
      belt: 'Nashik & Manmad Onion Trading Hubs, Maharashtra',
      packing: 'Breathable mesh bags or jute/leno sacks in commercial bulk weights',
      transit: 'Dry ventilated container or bulk dispatch coordination',
    },
    turmeric: {
      belt: 'Sangli Spice Belt, Maharashtra',
      packing: 'Moisture-protected PP woven / kraft sacks matched to whole or ground forms',
      transit: 'Dry container loading with export moisture & cleanliness checks',
    },
    chillies: {
      belt: 'Maharashtra Agricultural & Spice Sourcing Zones',
      packing: 'Ventilated cartons / crates for fresh green chillies or bulk sacks',
      transit: 'Sorted, stem-checked dispatch aligned to transit duration',
    },
  };

  const activeHandling =
    commodityHandling[currentProduct.id] || commodityHandling.grapes;

  const docChecklist = [
    'Commercial Invoice & Packing List',
    'Phytosanitary Certificate (where required)',
    'Certificate of Origin',
    'Bill of Lading / Airway Bill',
    'APEDA / IEC / FSSAI / Spices Board Reference (as applicable)',
    'Buyer-Specific Inspection or Lab Certificates (on request)',
  ];

  return (
    <div className="bg-[#FFFFFF] text-[#111111]">
      {/* 1. Split Photographic Hero */}
      <section className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10 pt-14 pb-16 lg:pt-20 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#142D20] mb-4">
              <span className="h-1.5 w-6 bg-[#C51E28] inline-block" />
              Export Solutions · India to Global Ports
            </div>
            <h1 className="font-display text-[40px] sm:text-[54px] font-bold leading-[1.04] tracking-[-0.03em] text-[#111111]">
              A Disciplined Six-Stage Export Process.
            </h1>
            <p className="mt-5 text-[16.5px] leading-relaxed text-[#525852] max-w-[540px]">
              From initial B2B specification review to Maharashtra farm-belt sourcing,
              grading, export packaging, and freight handover—every shipment follows a
              structured commercial workflow.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                to="/quote"
                className="inline-flex items-center gap-2 rounded-md bg-[#142D20] px-6 py-3.5 text-[14px] font-semibold text-white hover:bg-[#1e422f] transition-colors"
              >
                <span>Request Export Quotation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 border-b border-[#111111] pb-1 text-[14px] font-semibold text-[#111111] hover:text-[#142D20] hover:border-[#142D20] transition-colors"
              >
                <span>View 5 Export Products</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="mt-8 pt-6 border-t border-[#111111]/10 flex flex-wrap gap-x-6 gap-y-3 text-[13.5px] font-semibold">
              <Link to="/quality" className="pb-1 border-b border-[#111111]/30 hover:border-[#C51E28] hover:text-[#142D20]">
                Quality &amp; Compliance →
              </Link>
              <Link to="/packaging" className="pb-1 border-b border-[#111111]/30 hover:border-[#C51E28] hover:text-[#142D20]">
                Packaging →
              </Link>
              <Link to="/logistics" className="pb-1 border-b border-[#111111]/30 hover:border-[#C51E28] hover:text-[#142D20]">
                Logistics →
              </Link>
              <Link to="/global-markets" className="pb-1 border-b border-[#111111]/30 hover:border-[#C51E28] hover:text-[#142D20]">
                Global Markets →
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-[#111111]/10 bg-[#E4EBDD]">
              <img
                src="/images/hero-turmeric.jpg"
                alt="Golden Indian turmeric harvest prepared for export trade"
                className="w-full h-[320px] sm:h-[420px] object-cover"
              />
              <div className="bg-white border-t border-[#111111]/10 px-5 py-3.5 flex flex-wrap items-center justify-between gap-2 text-[12.5px]">
                <span className="font-semibold text-[#111111] flex items-center gap-1.5">
                  <Package className="w-3.5 h-3.5 text-[#142D20]" />
                  Export-Ready Packing &amp; Palletization
                </span>
                <span className="text-[#525852]">
                  International &amp; Domestic B2B Dispatch
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive 6-Stage Export Workflow (Light Sage Green) */}
      <section className="bg-[#E4EBDD] py-16 lg:py-20">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#142D20]">
                Step-By-Step Execution
              </p>
              <h2 className="font-display text-[30px] sm:text-[38px] font-bold tracking-[-0.02em] text-[#111111] mt-1">
                Explore Each Export Stage.
              </h2>
            </div>
            <p className="text-[14px] text-[#525852] max-w-[380px]">
              Select any stage below to inspect deliverables, buyer inputs, and quality checkpoints.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {steps.map(({ num, icon: Icon, title, desc }) => {
              const isActive = num === activeStep;
              return (
                <button
                  key={num}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveStep(num)}
                  className={`text-left rounded-xl p-6 transition-all border ${
                    isActive
                      ? 'bg-[#142D20] text-white border-[#142D20] shadow-md'
                      : 'bg-white text-[#111111] border-[#142D20]/10 hover:border-[#142D20]/35'
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className={`h-11 w-11 rounded-full flex items-center justify-center ${
                        isActive
                          ? 'bg-white/15 text-white'
                          : 'bg-[#E4EBDD] text-[#142D20]'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </span>
                    <span
                      className={`text-[11px] font-bold tracking-[0.14em] ${
                        isActive ? 'text-[#E4EBDD]' : 'text-[#C51E28]'
                      }`}
                    >
                      STAGE {num}
                    </span>
                  </div>
                  <h3
                    className={`font-display text-[20px] font-bold ${
                      isActive ? 'text-white' : 'text-[#111111]'
                    }`}
                  >
                    {title}
                  </h3>
                  <p
                    className={`mt-2 text-[14px] leading-relaxed ${
                      isActive ? 'text-[#E4EBDD]/85' : 'text-[#525852]'
                    }`}
                  >
                    {desc}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Live Stage Detail Breakdown */}
          <div className="mt-6 rounded-xl bg-white border border-[#142D20]/15 p-6 sm:p-8 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#111111]/10">
              <div className="flex items-center gap-3">
                <span className="rounded-md bg-[#142D20] px-2.5 py-1 text-[11px] font-bold tracking-[0.12em] text-white">
                  STAGE {currentStep.num}
                </span>
                <h3 className="font-display text-[22px] font-bold text-[#111111]">
                  {currentStep.title}
                </h3>
              </div>
              <Link
                to="/quote"
                className="text-[13.5px] font-semibold text-[#142D20] hover:underline inline-flex items-center gap-1"
              >
                <span>Request Export Quote</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#142D20]/70">
                  Key Deliverable
                </p>
                <p className="mt-1.5 text-[14.5px] text-[#111111] leading-relaxed">
                  {currentStep.deliverable}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#142D20]/70">
                  Buyer Inputs Needed
                </p>
                <p className="mt-1.5 text-[14.5px] text-[#111111] leading-relaxed">
                  {currentStep.buyerInput}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#C51E28]">
                  Quality Checkpoint
                </p>
                <p className="mt-1.5 text-[14.5px] text-[#111111] leading-relaxed">
                  {currentStep.checkpoint}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Four Core Export Capabilities (Visual Cards) */}
      <section className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10 py-16 lg:py-20">
        <div className="max-w-[660px] mb-10">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#142D20]">
            Specialized Capabilities
          </p>
          <h2 className="font-display text-[32px] sm:text-[40px] font-bold leading-[1.08] tracking-[-0.025em] text-[#111111] mt-2">
            End-to-End Trade Infrastructure.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1: Quality & Compliance */}
          <Link
            to="/quality"
            className="group rounded-xl border border-[#111111]/10 overflow-hidden bg-white hover:border-[#142D20]/35 transition-all flex flex-col"
          >
            <div className="h-[220px] overflow-hidden">
              <img
                src="/images/hero-pomegranate.jpg"
                alt="Sunlit ruby-red pomegranates inspected for export quality"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#142D20]">
                  01 · Standards
                </span>
                <h3 className="font-display text-[22px] font-bold text-[#111111] mt-1">
                  Quality &amp; Compliance
                </h3>
                <p className="mt-2 text-[14.5px] text-[#525852] leading-relaxed">
                  Visual sorting, size grading, and export-compliant inspection across fresh
                  fruits, vegetables, and spices.
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#142D20]">
                <span>Explore Quality Standards</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </div>
          </Link>

          {/* Card 2: Packaging Solutions */}
          <Link
            to="/packaging"
            className="group rounded-xl border border-[#111111]/10 overflow-hidden bg-white hover:border-[#142D20]/35 transition-all flex flex-col"
          >
            <div className="h-[220px] overflow-hidden">
              <img
                src="/images/hero-chillies.jpg"
                alt="Fresh green chillies harvested in woven baskets for export packing"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#142D20]">
                  02 · Protection
                </span>
                <h3 className="font-display text-[22px] font-bold text-[#111111] mt-1">
                  Packaging Solutions
                </h3>
                <p className="mt-2 text-[14.5px] text-[#525852] leading-relaxed">
                  Ventilated export cartons, punnets, mesh sacks, and custom buyer
                  labelling built for long-haul transit.
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#142D20]">
                <span>Explore Packaging Options</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </div>
          </Link>

          {/* Card 3: Logistics & Dispatch */}
          <Link
            to="/logistics"
            className="group rounded-xl border border-[#111111]/10 overflow-hidden bg-white hover:border-[#142D20]/35 transition-all flex flex-col"
          >
            <div className="h-[220px] overflow-hidden">
              <img
                src="https://images.pexels.com/photos/262353/pexels-photo-262353.jpeg?auto=compress&cs=tinysrgb&w=1400"
                alt="Container cargo ship departing international export port"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#142D20]">
                  03 · Freight &amp; Cold Chain
                </span>
                <h3 className="font-display text-[22px] font-bold text-[#111111] mt-1">
                  Logistics &amp; Shipping
                </h3>
                <p className="mt-2 text-[14.5px] text-[#525852] leading-relaxed">
                  Coordinated hub aggregation from Nashik, Sangli, and Manmad with
                  temperature-managed options where required.
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#142D20]">
                <span>Explore Logistics</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </div>
          </Link>

          {/* Card 4: Global Markets */}
          <Link
            to="/global-markets"
            className="group rounded-xl border border-[#111111]/10 overflow-hidden bg-white hover:border-[#142D20]/35 transition-all flex flex-col"
          >
            <div className="h-[220px] bg-[#E4EBDD] p-4 flex items-center justify-center overflow-hidden">
              <div className="w-full max-w-[380px]">
                <WorldExportMap />
              </div>
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#142D20]">
                  04 · International Trade
                </span>
                <h3 className="font-display text-[22px] font-bold text-[#111111] mt-1">
                  Global Markets
                </h3>
                <p className="mt-2 text-[14.5px] text-[#525852] leading-relaxed">
                  Serving international importers, wholesalers, supermarkets, and food
                  processors from Maharashtra, India.
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#142D20]">
                <span>Explore Global Markets</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* 4. Commodity-Specific Export Handling (Deep Forest Green) */}
      <section className="bg-[#142D20] text-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#E4EBDD]/75">
                Commodity Handling Matrix
              </p>
              <h2 className="font-display text-[30px] sm:text-[40px] font-bold leading-[1.08] text-white mt-2">
                Tailored Handling for Every Product.
              </h2>
            </div>

            <div className="flex flex-wrap lg:flex-nowrap gap-2">
              {featuredProducts.map((p) => {
                const selected = p.id === activeProductId;
                return (
                  <button
                    key={p.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActiveProductId(p.id)}
                    className={`rounded-full px-3.5 py-2 text-[12.5px] font-semibold whitespace-nowrap transition-all ${
                      selected
                        ? 'bg-white text-[#142D20]'
                        : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    {p.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl bg-white/10 border border-white/15 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4">
              <img
                src={currentProduct.image}
                alt={currentProduct.imageAlt || currentProduct.name}
                className="w-full h-[230px] sm:h-[260px] rounded-xl object-cover"
              />
            </div>
            <div className="lg:col-span-8">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#E4EBDD]/75">
                {currentProduct.categoryLabel} · Origin: {currentProduct.origin}
              </p>
              <h3 className="font-display text-[28px] sm:text-[32px] font-bold text-white mt-1">
                {currentProduct.name}
              </h3>
              <p className="mt-2 text-[15px] text-[#E4EBDD]/85 leading-relaxed max-w-[680px]">
                {currentProduct.description}
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-5 pt-5 border-t border-white/15">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#E4EBDD]/70 font-bold">
                    Sourcing Belt
                  </p>
                  <p className="mt-1 text-[14px] text-white leading-snug">
                    {activeHandling.belt}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#E4EBDD]/70 font-bold">
                    Packaging Format
                  </p>
                  <p className="mt-1 text-[14px] text-white leading-snug">
                    {activeHandling.packing}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#E4EBDD]/70 font-bold">
                    Transit Mode
                  </p>
                  <p className="mt-1 text-[14px] text-white leading-snug">
                    {activeHandling.transit}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Link
                  to={`/quote?product=${encodeURIComponent(currentProduct.name)}`}
                  className="inline-flex items-center gap-2 rounded-md bg-white px-5 py-3 text-[14px] font-semibold text-[#142D20] hover:bg-[#E4EBDD] transition-colors"
                >
                  <span>Request Quote for {currentProduct.name}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to={`/products/${currentProduct.id}`}
                  className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#E4EBDD] hover:text-white"
                >
                  <span>View Product Details</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Export Documentation & CTA Band (Light Sage Green) */}
      <section className="bg-[#E4EBDD] py-16">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#142D20]">
              Trade Paperwork Readiness
            </p>
            <h2 className="font-display text-[28px] sm:text-[34px] font-bold tracking-[-0.02em] text-[#111111] mt-1">
              Documentation Coordinated Per Shipment.
            </h2>
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {docChecklist.map((doc) => (
                <div
                  key={doc}
                  className="flex items-start gap-2.5 rounded-lg bg-white px-4 py-3 border border-[#142D20]/10"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#142D20] shrink-0 mt-0.5" />
                  <span className="text-[13.5px] font-medium text-[#111111] leading-snug">
                    {doc}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl bg-white p-7 border border-[#142D20]/15 shadow-sm">
            <Globe2 className="w-6 h-6 text-[#142D20] mb-3" />
            <h3 className="font-display text-[24px] font-bold text-[#111111]">
              Ready to plan your next consignment?
            </h3>
            <p className="mt-2 text-[14.5px] text-[#525852] leading-relaxed">
              Share your target product, volume, packaging format, and destination port.
              Our export desk will respond with tailored commercial terms.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/quote"
                className="inline-flex items-center gap-2 rounded-md bg-[#142D20] px-5 py-3 text-[14px] font-semibold text-white hover:bg-[#1e422f] transition-colors"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-md border border-[#142D20]/25 px-5 py-3 text-[14px] font-semibold text-[#111111] hover:border-[#142D20] transition-colors"
              >
                <span>Contact Team</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

/* 6. Contact — /contact */
export const ContactPage: React.FC = () => (
  <div className="bg-[#FFFFFF] text-[#111111]">
    <section className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10 py-16 lg:py-22">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-6">
          <p className="eyebrow mb-3">Contact Us</p>
          <h1 className="font-display text-[40px] sm:text-[52px] font-bold leading-[1.05] tracking-[-0.03em]">
            Let&apos;s Discuss Your Next Order.
          </h1>
          <p className="mt-5 text-[16px] leading-relaxed text-[#525852] max-w-[480px]">
            Connect with PR Enterprises India for product availability, export documentation, and
            bulk quotation enquiries.
          </p>
          <div className="mt-8 space-y-4 text-[15px]">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#142D20] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Maharashtra, India</p>
                <p className="text-[#525852] text-[14px]">
                  {businessLocations.map((l) => l.city).join(' · ')} &amp; additional regional hubs
                </p>
              </div>
            </div>
            {siteConfig.phone && (
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#142D20]" />
                <a href={`tel:${siteConfig.phone}`} className="hover:underline">{siteConfig.phone}</a>
              </div>
            )}
            {siteConfig.email && (
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#142D20]" />
                <a href={`mailto:${siteConfig.email}`} className="hover:underline">{siteConfig.email}</a>
              </div>
            )}
          </div>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/quote"
              className="inline-flex items-center gap-2 rounded-md bg-[#142D20] px-6 py-3 text-[14px] font-semibold text-white hover:bg-[#0e2017]"
            >
              <span>Request a Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/locations"
              className="inline-flex items-center gap-2 pb-1 border-b border-[#111111] text-[14px] font-semibold self-center"
            >
              <span>View Interactive Maps</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
        <div className="lg:col-span-6">
          <img
            src="/images/hero-vineyard.jpg"
            alt="Sunlit Indian agricultural landscape"
            className="w-full h-[380px] object-cover"
          />
        </div>
      </div>
    </section>
  </div>
);

/* 7. Privacy Policy — /privacy-policy */
export const PrivacyPolicyPage: React.FC = () => (
  <div className="bg-[#FFFFFF] text-[#111111] py-18">
    <div className="mx-auto max-w-[780px] px-5 sm:px-8 space-y-6">
      <p className="eyebrow">Legal</p>
      <h1 className="font-display text-[36px] sm:text-[44px] font-bold tracking-[-0.03em]">
        Privacy Policy
      </h1>
      <p className="text-[15px] leading-relaxed text-[#525852]">
        PR Enterprises India collects commercial contact details solely when voluntarily submitted
        through our enquiry or quotation forms in order to respond to business requests.
      </p>
      <p className="text-[15px] leading-relaxed text-[#525852]">
        We do not sell or distribute buyer contact information to third parties for unrelated
        marketing purposes. Verified legal entity details, registered office address, and privacy
        officer contact information will be updated upon final production launch.
      </p>
      <Link to="/contact" className="inline-flex items-center gap-2 pb-1 border-b border-[#111111] text-[14px] font-semibold">
        <span>Contact PR Enterprises</span>
        <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  </div>
);

/* 8. Terms & Conditions — /terms-conditions */
export const TermsConditionsPage: React.FC = () => (
  <div className="bg-[#FFFFFF] text-[#111111] py-18">
    <div className="mx-auto max-w-[780px] px-5 sm:px-8 space-y-6">
      <p className="eyebrow">Legal</p>
      <h1 className="font-display text-[36px] sm:text-[44px] font-bold tracking-[-0.03em]">
        Terms &amp; Conditions
      </h1>
      <p className="text-[15px] leading-relaxed text-[#525852]">
        Information published on this website is intended for general commercial B2B enquiry
        purposes only. Product availability, varieties, grades, pricing, packaging, payment terms,
        and delivery timelines are confirmed exclusively through official written quotations and
        signed sales agreements.
      </p>
      <p className="text-[15px] leading-relaxed text-[#525852]">
        All commercial shipments are subject to agreed quality specifications, applicable export
        regulations, and formal documentation confirmed prior to dispatch.
      </p>
      <Link to="/contact" className="inline-flex items-center gap-2 pb-1 border-b border-[#111111] text-[14px] font-semibold">
        <span>Contact PR Enterprises</span>
        <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  </div>
);
