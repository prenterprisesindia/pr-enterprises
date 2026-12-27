import React from 'react';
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
} from 'lucide-react';
import { Link } from '../lib/router';
import { WorldExportMap } from '../components/WorldExportMap';
import { siteConfig, businessLocations, complianceStandards } from '../data/siteData';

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
            src="/images/infra-facility.jpg"
            alt="Agricultural export packaging line"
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

/* 5. Export Process — /export-solutions */
export const ExportProcessPage: React.FC = () => {
  const steps = [
    { num: '01', icon: MessageSquare, title: 'Buyer Enquiry', desc: 'Confirm product, grade, volume, packaging format, and target destination.' },
    { num: '02', icon: Sprout, title: 'Product Sourcing', desc: 'Coordinate procurement across established Maharashtra agricultural belts.' },
    { num: '03', icon: ShieldCheck, title: 'Quality Inspection', desc: 'Visual grading, sizing, and specification verification prior to packing.' },
    { num: '04', icon: Package, title: 'Processing & Packaging', desc: 'Export cartons, ventilated crates, or bulk sacks matched to buyer specs.' },
    { num: '05', icon: FileText, title: 'Documentation', desc: 'Applicable trade, commercial, and phytosanitary documentation.' },
    { num: '06', icon: Truck, title: 'Shipment Coordination', desc: 'Scheduled loading and handover to freight and logistics partners.' },
  ];

  return (
    <div className="bg-[#FFFFFF] text-[#111111]">
      <section className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10 pt-16 pb-14 border-b border-[#111111]/10">
        <p className="eyebrow mb-3">Export Solutions</p>
        <h1 className="font-display text-[40px] sm:text-[54px] font-bold leading-[1.04] tracking-[-0.03em] max-w-[740px]">
          A Disciplined Six-Stage Export Process.
        </h1>
        <div className="mt-8 flex flex-wrap gap-6 text-[13.5px] font-semibold">
          <Link to="/quality" className="pb-1 border-b border-[#111111] hover:border-[#C51E28]">Quality &amp; Compliance →</Link>
          <Link to="/packaging" className="pb-1 border-b border-[#111111] hover:border-[#C51E28]">Packaging →</Link>
          <Link to="/logistics" className="pb-1 border-b border-[#111111] hover:border-[#C51E28]">Logistics →</Link>
          <Link to="/global-markets" className="pb-1 border-b border-[#111111] hover:border-[#C51E28]">Global Markets →</Link>
        </div>
      </section>

      <section className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10 py-18">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
          {steps.map(({ num, icon: Icon, title, desc }) => (
            <div key={num} className="border-t border-[#111111]/15 pt-6">
              <div className="flex items-center justify-between mb-4">
                <span className="h-11 w-11 rounded-full bg-[#E4EBDD] text-[#142D20] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </span>
                <span className="text-[11px] font-bold tracking-[0.14em] text-[#C51E28]">{num}</span>
              </div>
              <h2 className="font-display text-[21px] font-bold text-[#111111]">{title}</h2>
              <p className="mt-2 text-[14.5px] leading-relaxed text-[#525852]">{desc}</p>
            </div>
          ))}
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
