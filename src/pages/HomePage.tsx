import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  MapPin,
  Plus,
  Minus,
  CheckCircle2,
  AlertCircle,
  Loader2,
  MessageSquare,
  Sprout,
  ShieldCheck,
  Package,
  Truck,
  FileText,
  Layers,
  Globe2,
  ExternalLink,
} from 'lucide-react';
import { CinematicHeroCarousel } from '../components/CinematicHeroCarousel';
import { ProductShowcase } from '../components/ProductShowcase';
import { WorldExportMap } from '../components/WorldExportMap';
import { Link } from '../lib/router';
import { submitEnquiry } from '../lib/supabase';

const capabilities = [
  {
    title: 'Quality',
    desc: 'Consistent, export-grade selection and visual grading.',
    Icon: ShieldCheck,
  },
  {
    title: 'Infrastructure',
    desc: 'Organized, export-ready handling across key stages.',
    Icon: Layers,
  },
  {
    title: 'Export Coordination',
    desc: 'Transparent support from initial enquiry to dispatch.',
    Icon: Globe2,
  },
];

const processSteps = [
  {
    label: 'Buyer Enquiry',
    detail: 'Understanding product type, desired grade, packaging preference, volume, and destination port.',
    Icon: MessageSquare,
  },
  {
    label: 'Product Sourcing',
    detail: 'Coordinating procurement across established agricultural growing belts in Maharashtra, India.',
    Icon: Sprout,
  },
  {
    label: 'Quality Inspection',
    detail: 'Careful sorting, visual grading, and specification verification prior to packing.',
    Icon: ShieldCheck,
  },
  {
    label: 'Processing & Packaging',
    detail: 'Product-appropriate export cartons, ventilated crates, or bulk agricultural sacks.',
    Icon: Package,
  },
  {
    label: 'Documentation',
    detail: 'Preparing applicable commercial invoices, packing lists, and phytosanitary paperwork.',
    Icon: FileText,
  },
  {
    label: 'Shipment Coordination',
    detail: 'Scheduled loading, port handover, and freight coordination from India to destination.',
    Icon: Truck,
  },
];

const locationHubs = [
  { city: 'Nashik', focus: 'Green Grapes · Pomegranates · Red Onions' },
  { city: 'Sangli', focus: 'Turmeric · Green Chillies · Green Grapes' },
  { city: 'Manmad', focus: 'Red Onions · Regional Dispatch' },
];

const homeFaqs = [
  {
    q: 'Which products do you export?',
    a: 'PR Enterprises focuses exclusively on five core Indian agricultural products: Grapes, Pomegranates, Red Onions, Turmeric, and Green Chillies.',
  },
  {
    q: 'What is your minimum order quantity (MOQ)?',
    a: 'MOQ depends on the selected product, packaging format, and destination mode. Share your target volume in the enquiry form for confirmation.',
  },
  {
    q: 'Can you provide customized export packaging?',
    a: 'Yes, product-appropriate cartons, ventilated crates, and buyer-specified packing formats can be aligned during the quotation stage.',
  },
  {
    q: 'How do you ensure export quality and grading?',
    a: 'Every batch undergoes sorting, visual grading, and specification verification prior to packing and dispatch.',
  },
  {
    q: 'Which international markets do you serve?',
    a: 'We welcome commercial B2B export enquiries from international importers worldwide as well as domestic bulk buyers across India. Market-specific eligibility is verified per enquiry.',
  },
  {
    q: 'How is shipping and documentation coordinated?',
    a: 'Dispatch scheduling, freight handover, and applicable trade or phytosanitary documentation are coordinated for confirmed orders.',
  },
  {
    q: 'How can we request a business quotation?',
    a: 'Complete the B2B enquiry form on this page with your product, quantity, buyer type, and destination details to receive a tailored response.',
  },
];

export const HomePage: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [activeHub, setActiveHub] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [form, setForm] = useState({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    country: '',
    buyerType: 'International Buyer',
    product: 'Grapes',
    quantity: '',
    requirements: '',
    consent: false,
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      setForm((prev) => ({ ...prev, [name]: (e.target as HTMLInputElement).checked }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmittedRef(null);

    if (!form.fullName.trim() || !form.companyName.trim() || !form.email.trim() || !form.country.trim()) {
      setError('Please complete all required fields marked with *.');
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      setError('Please enter a valid business email address.');
      return;
    }
    if (!form.consent) {
      setError('Please confirm privacy consent before submitting your enquiry.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await submitEnquiry({
        full_name: form.fullName,
        company_name: form.companyName,
        business_email: form.email,
        phone: form.phone,
        country: form.country,
        buyer_type: form.buyerType,
        product_required: form.product,
        required_quantity: form.quantity,
        additional_requirements: form.requirements,
      });
      setSubmittedRef(res.referenceCode);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit enquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#FFFFFF] text-[#111111]">
      {/* 1. Full-Width Cinematic Hero Carousel */}
      <CinematicHeroCarousel />

      {/* 2. Refined Product Strip & Asymmetric Photographic Showcase */}
      <ProductShowcase />

      {/* 3. Organic-Luxury Approach Split + Buyer Trust Banner (Matching Reference) */}
      <section aria-label="Our Approach — Quality in Every Detail" className="bg-[#FFFFFF] py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Approach Copy & 3 Bottom Pillars */}
            <div className="lg:col-span-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#2D4722]/75 mb-3">
                Our Approach
              </p>
              <h2 className="font-display font-bold text-[#2D4722] text-[34px] sm:text-[42px] lg:text-[44px] leading-[1.06] tracking-[-0.025em] uppercase">
                Quality in Every
                <br />
                Detail.
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.65] text-[#525852]">
                PR Enterprises connects international and domestic buyers with India&apos;s
                five focused agricultural commodities through lot-level grading,
                export-compliant packing, and transparent trade coordination.
              </p>

              <div className="mt-8 pt-6 border-t border-[#2D4722]/10 grid grid-cols-3 gap-4">
                <div>
                  <span className="inline-flex h-8 w-8 rounded-lg bg-[#E4EBDD] text-[#2D4722] items-center justify-center mb-2">
                    <ShieldCheck className="w-4 h-4" />
                  </span>
                  <p className="text-[12px] font-semibold text-[#111111] leading-snug">
                    Quality checks at every stage
                  </p>
                </div>
                <div>
                  <span className="inline-flex h-8 w-8 rounded-lg bg-[#E4EBDD] text-[#2D4722] items-center justify-center mb-2">
                    <Layers className="w-4 h-4" />
                  </span>
                  <p className="text-[12px] font-semibold text-[#111111] leading-snug">
                    Product-matched export packing
                  </p>
                </div>
                <div>
                  <span className="inline-flex h-8 w-8 rounded-lg bg-[#E4EBDD] text-[#2D4722] items-center justify-center mb-2">
                    <Globe2 className="w-4 h-4" />
                  </span>
                  <p className="text-[12px] font-semibold text-[#111111] leading-snug">
                    Origin-to-port coordination
                  </p>
                </div>
              </div>

              <div className="mt-7">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-[#2D4722] px-5 py-2.5 text-[13px] font-semibold text-white hover:bg-[#142D20] transition-colors group"
                >
                  <span>Discover Our Company</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>

            {/* Right Rounded Operational Photograph + Floating Info Card */}
            <div className="lg:col-span-7 relative">
              <div className="relative rounded-2xl overflow-hidden bg-[#E4EBDD] border border-[#2D4722]/10">
                <img
                  src="/images/hero-turmeric.jpg"
                  alt="Freshly harvested golden Indian turmeric and agricultural field"
                  className="w-full h-[320px] sm:h-[400px] lg:h-[430px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1F3316]/65 via-transparent to-transparent" />

                <Link
                  to="/infrastructure"
                  className="absolute bottom-5 left-5 inline-flex items-center gap-3 text-white group"
                >
                  <span className="h-11 w-11 rounded-full bg-white/95 text-[#2D4722] flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                  <span className="text-[13px] font-semibold leading-tight">
                    Explore Sorting &amp;
                    <br />
                    Infrastructure
                  </span>
                </Link>

                <div className="hidden sm:block absolute bottom-5 right-5 rounded-xl bg-white/92 backdrop-blur-md border border-[#2D4722]/10 px-4 py-3 shadow-sm max-w-[210px]">
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#2D4722]/75">
                    Sourcing Network
                  </p>
                  <p className="font-display text-[17px] font-bold text-[#2D4722] mt-0.5">
                    Nashik · Sangli · Manmad
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Rounded Dark Olive-Green Buyer Trust Banner */}
          <div className="mt-8 rounded-2xl bg-[#2D4722] text-white px-6 py-7 sm:px-10 sm:py-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#E4EBDD]/75">
                Built For Global &amp; Domestic Trade
              </p>
              <h3 className="font-display text-[20px] sm:text-[24px] font-bold text-white mt-1">
                International Importers · Wholesale Distributors · Supermarkets · Food Processors
              </h3>
            </div>
            <Link
              to="/quote"
              className="inline-flex items-center gap-2 rounded-full bg-white text-[#2D4722] hover:bg-[#E4EBDD] px-6 py-3 text-[13.5px] font-semibold transition-colors shrink-0 w-fit"
            >
              <span>Become a Partner</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Dark Forest-Green Export Operations & Global Dispatch Showcase */}
      <section
        aria-label="Infrastructure — From Origin to Destination"
        className="bg-[#142D20] text-white py-14 sm:py-18 lg:py-20"
      >
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Editorial Narrative & 4 Direct Links */}
            <div className="lg:col-span-5">
              <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#E4EBDD]/80 mb-3">
                <span className="h-1.5 w-5 bg-[#C51E28] inline-block" />
                Operations &amp; Handling
              </p>
              <h2 className="font-display font-bold text-white text-[34px] sm:text-[44px] lg:text-[48px] leading-[1.05] tracking-[-0.025em]">
                From Indian Farms to Global Ports.
              </h2>
              <p className="mt-4 text-[15.5px] leading-relaxed text-[#E4EBDD]/85 max-w-[440px]">
                Every consignment moves through disciplined sorting, export-grade
                packing, phytosanitary paperwork, and scheduled sea or air dispatch.
              </p>

              <div className="mt-7 flex flex-wrap gap-2.5">
                {[
                  { label: 'Quality & Compliance', to: '/quality' },
                  { label: 'Packaging Solutions', to: '/packaging' },
                  { label: 'Logistics & Shipping', to: '/logistics' },
                  { label: 'Infrastructure', to: '/infrastructure' },
                ].map((item) => (
                  <Link
                    key={item.label}
                    to={item.to}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white hover:text-[#142D20] border border-white/15 px-4 py-2 text-[12.5px] font-semibold text-white transition-colors"
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Right Visual Operations Bento */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-4">
              <div className="sm:col-span-7 relative rounded-2xl overflow-hidden min-h-[280px] sm:min-h-[340px] bg-[#0e2017]">
                <img
                  src="https://images.pexels.com/photos/262353/pexels-photo-262353.jpeg?auto=compress&cs=tinysrgb&w=1400"
                  alt="Container cargo ship departing international export port"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#142D20]/85 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#E4EBDD]">
                    Global Sea &amp; Port Dispatch
                  </p>
                  <p className="font-display text-[18px] font-bold text-white mt-0.5">
                    Container-Ready Export Logistics
                  </p>
                </div>
              </div>

              <div className="sm:col-span-5 flex flex-col gap-4">
                <div className="flex-1 rounded-2xl bg-white/10 border border-white/15 p-5 flex flex-col justify-between">
                  <Globe2 className="w-6 h-6 text-[#E4EBDD]" />
                  <div>
                    <p className="font-display text-[18px] font-bold text-white">
                      Reefer &amp; Dry Dispatch
                    </p>
                    <p className="mt-1 text-[13px] text-[#E4EBDD]/80 leading-relaxed">
                      Temperature-managed and ventilated container coordination matched
                      to produce shelf life.
                    </p>
                  </div>
                </div>

                <div className="flex-1 rounded-2xl bg-[#E4EBDD] text-[#142D20] p-5 flex flex-col justify-between">
                  <ShieldCheck className="w-6 h-6 text-[#142D20]" />
                  <div>
                    <p className="font-display text-[18px] font-bold text-[#142D20]">
                      Full Export Paperwork
                    </p>
                    <p className="mt-1 text-[13px] text-[#142D20]/80 leading-relaxed">
                      Commercial invoice, packing list, phytosanitary &amp; origin
                      certificates.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Light Sage Green (#E4EBDD) — Interactive Capabilities, Export Workflow & Maharashtra Location Card */}
      <section className="bg-[#E4EBDD] text-[#111111] py-18 sm:py-22 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {/* Left Column: Elevated Capability Cards + Interactive 6-Stage Export Workflow */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-6">
              {/* 3 Pure-White Capability Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {capabilities.map((cap) => {
                  const Icon = cap.Icon;
                  return (
                    <div
                      key={cap.title}
                      className="rounded-xl bg-[#FFFFFF] p-5 border border-[#142D20]/8 transition-transform duration-200 hover:-translate-y-0.5"
                    >
                      <span className="inline-flex h-10 w-10 rounded-lg bg-[#142D20] text-white items-center justify-center mb-3.5">
                        <Icon className="w-5 h-5" strokeWidth={1.7} />
                      </span>
                      <h3 className="font-display text-[16px] font-bold text-[#111111]">
                        {cap.title}
                      </h3>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-[#525852]">
                        {cap.desc}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Interactive 6-Stage Export Process Card */}
              <div className="rounded-2xl bg-[#FFFFFF] border border-[#142D20]/8 p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
                    <div>
                      <p className="eyebrow mb-1.5">Our Export Process</p>
                      <h2 className="font-display text-[24px] sm:text-[28px] font-bold text-[#111111]">
                        Six Disciplined Stages.
                      </h2>
                    </div>
                    <span className="text-[11.5px] font-semibold text-[#525852]">
                      Select any stage to inspect
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {processSteps.map((step, idx) => {
                      const Icon = step.Icon;
                      const isActive = activeStep === idx;
                      return (
                        <button
                          key={step.label}
                          type="button"
                          onClick={() => setActiveStep(idx)}
                          className={`group text-left rounded-xl p-3.5 border transition-all cursor-pointer ${
                            isActive
                              ? 'bg-[#142D20] text-white border-[#142D20] shadow-sm'
                              : 'bg-[#E4EBDD]/40 text-[#111111] border-[#142D20]/8 hover:bg-[#E4EBDD]/80'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-2.5">
                            <span
                              className={`h-8 w-8 rounded-lg flex items-center justify-center ${
                                isActive
                                  ? 'bg-white/15 text-white'
                                  : 'bg-white text-[#142D20]'
                              }`}
                            >
                              <Icon className="w-4 h-4" strokeWidth={1.75} />
                            </span>
                            <span
                              className={`text-[11px] font-bold tabular-nums ${
                                isActive ? 'text-[#E4EBDD]' : 'text-[#C51E28]'
                              }`}
                            >
                              0{idx + 1}
                            </span>
                          </div>
                          <p className="text-[13px] font-bold leading-snug">{step.label}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Active Stage Detail Strip */}
                <div className="mt-5 pt-4 border-t border-[#111111]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="text-[13.5px] text-[#525852] leading-relaxed">
                    <strong className="text-[#111111]">
                      0{activeStep + 1}. {processSteps[activeStep].label}:
                    </strong>{' '}
                    {processSteps[activeStep].detail}
                  </p>
                  <Link
                    to="/export-solutions"
                    className="inline-flex items-center gap-1.5 text-[12.5px] font-bold text-[#142D20] hover:text-[#C51E28] shrink-0 transition-colors"
                  >
                    <span>Full Workflow</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Column: Elevated White Maharashtra Location Card */}
            <div className="lg:col-span-6">
              <div className="h-full rounded-2xl bg-[#FFFFFF] border border-[#142D20]/8 p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <p className="eyebrow mb-2">Our Location</p>
                  <h2 className="font-display text-[28px] sm:text-[34px] font-bold text-[#111111] leading-[1.08]">
                    Maharashtra, India.
                  </h2>

                  {/* Interactive City Selector Pills */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {locationHubs.map((hub, idx) => (
                      <button
                        key={hub.city}
                        type="button"
                        onClick={() => setActiveHub(idx)}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] font-bold transition-colors cursor-pointer ${
                          activeHub === idx
                            ? 'bg-[#2D4722] text-white'
                            : 'bg-[#E4EBDD]/65 text-[#111111] hover:bg-[#E4EBDD]'
                        }`}
                      >
                        <MapPin className="w-3 h-3 text-[#C51E28]" />
                        <span>{hub.city}</span>
                      </button>
                    ))}
                  </div>
                  <p className="mt-2.5 text-[13px] text-[#525852]">
                    <strong className="text-[#111111]">{locationHubs[activeHub].city} Hub:</strong>{' '}
                    {locationHubs[activeHub].focus}
                  </p>
                </div>

                {/* Large Interactive World & Maharashtra Atlas */}
                <div className="my-5">
                  <WorldExportMap
                    activeHubId={locationHubs[activeHub].city.toLowerCase()}
                    onSelectHub={(id) => {
                      const idx = locationHubs.findIndex(
                        (h) => h.city.toLowerCase() === id
                      );
                      if (idx >= 0) setActiveHub(idx);
                    }}
                  />
                  <p className="mt-2.5 text-[11.5px] text-[#525852] flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C51E28] shrink-0" />
                    Origin: Maharashtra, India · Registered office &amp; facilities confirmed on enquiry
                  </p>
                </div>

                {/* Direct Actions */}
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      `${locationHubs[activeHub].city}, Maharashtra, India`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#2D4722] px-5 py-2.5 text-[13px] font-semibold text-white hover:bg-[#142D20] transition-colors"
                  >
                    <span>Directions to {locationHubs[activeHub].city}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <Link
                    to="/locations"
                    className="inline-flex items-center gap-1.5 pb-1 border-b border-[#111111] text-[13px] font-semibold text-[#111111] hover:border-[#C51E28] transition-colors"
                  >
                    <span>All Locations</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Pure-White Two-Column FAQ + Professional B2B Enquiry Form */}
      <section className="bg-[#FFFFFF] py-18 sm:py-22 lg:py-26 border-t border-[#111111]/8">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Left: Accessible FAQ Accordion */}
            <div className="lg:col-span-5">
              <p className="eyebrow mb-2">Buyer Guidance</p>
              <h2 className="font-display text-[30px] sm:text-[36px] font-bold text-[#111111] mb-7">
                Frequently Asked Questions
              </h2>

              <div className="divide-y divide-[#111111]/12 border-y border-[#111111]/12">
                {homeFaqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={faq.q}>
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="w-full py-4.5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                      >
                        <span className="text-[14.5px] font-semibold text-[#111111] group-hover:text-[#142D20] transition-colors">
                          {faq.q}
                        </span>
                        {isOpen ? (
                          <Minus className="w-4 h-4 text-[#C51E28] shrink-0" />
                        ) : (
                          <Plus className="w-4 h-4 text-[#111111]/70 shrink-0" />
                        )}
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.22 }}
                            className="overflow-hidden"
                          >
                            <div className="pb-4.5 pr-6 text-[14px] leading-relaxed text-[#525852]">
                              {faq.a}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>

              <Link
                to="/faq"
                className="mt-6 inline-flex items-center gap-1.5 pb-0.5 border-b border-[#111111] text-[13.5px] font-semibold text-[#111111] hover:border-[#C51E28] transition-colors"
              >
                <span>View all FAQs</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Right: Professional B2B Enquiry Form */}
            <div className="lg:col-span-7 lg:border-l lg:border-[#111111]/10 lg:pl-14">
              <p className="eyebrow mb-2">Commercial Desk</p>
              <h2 className="font-display text-[30px] sm:text-[36px] font-bold text-[#111111]">
                Request a Business Quote
              </h2>
              <p className="mt-2 text-[14.5px] text-[#525852] mb-7">
                Share your product requirements and our trade team will respond promptly.
              </p>

              {error && (
                <div className="mb-5 flex items-center gap-2.5 rounded-md bg-red-50 border border-[#C51E28]/30 px-4 py-3 text-[13.5px] text-[#C51E28]">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {submittedRef ? (
                <div className="border-t-2 border-[#142D20] bg-[#E4EBDD]/55 p-6 sm:p-7">
                  <div className="flex items-center gap-2.5 font-display font-bold text-[19px] text-[#142D20]">
                    <CheckCircle2 className="w-5 h-5" />
                    <span>Enquiry Submitted</span>
                  </div>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-[#525852]">
                    Thank you, <strong className="text-[#111111]">{form.fullName}</strong> (
                    {form.companyName}). Your commercial enquiry for{' '}
                    <strong className="text-[#111111]">{form.product}</strong> has been saved with
                    reference code{' '}
                    <code className="font-bold text-[#142D20] bg-white px-2 py-0.5 rounded">
                      {submittedRef}
                    </code>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRef(null);
                      setForm({
                        fullName: '',
                        companyName: '',
                        email: '',
                        phone: '',
                        country: '',
                        buyerType: 'International Buyer',
                        product: 'Grapes',
                        quantity: '',
                        requirements: '',
                        consent: false,
                      });
                    }}
                    className="mt-5 inline-flex items-center gap-2 rounded-md bg-[#142D20] px-5 py-2.5 text-[13.5px] font-semibold text-white cursor-pointer hover:bg-[#0e2017]"
                  >
                    <span>Submit Another Enquiry</span>
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  {/* Buyer Type Segmented Control */}
                  <div className="grid grid-cols-2 gap-2 p-1 rounded-md bg-[#E4EBDD]/60 max-w-[360px]">
                    {['International Buyer', 'Domestic Buyer'].map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setForm((prev) => ({ ...prev, buyerType: type }))}
                        className={`py-2 px-3 rounded text-[12.5px] font-semibold transition-colors cursor-pointer ${
                          form.buyerType === type
                            ? 'bg-[#142D20] text-white'
                            : 'text-[#111111]/75 hover:text-[#111111]'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="home-fullName" className="block text-[12px] font-semibold text-[#111111] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="home-fullName"
                        name="fullName"
                        type="text"
                        value={form.fullName}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className="w-full rounded-md border border-[#111111]/18 bg-[#FFFFFF] px-3.5 py-2.5 text-[14px] text-[#111111] focus:border-[#142D20]"
                      />
                    </div>
                    <div>
                      <label htmlFor="home-companyName" className="block text-[12px] font-semibold text-[#111111] mb-1.5">
                        Company Name *
                      </label>
                      <input
                        id="home-companyName"
                        name="companyName"
                        type="text"
                        value={form.companyName}
                        onChange={handleChange}
                        placeholder="Company or organization"
                        className="w-full rounded-md border border-[#111111]/18 bg-[#FFFFFF] px-3.5 py-2.5 text-[14px] text-[#111111] focus:border-[#142D20]"
                      />
                    </div>
                    <div>
                      <label htmlFor="home-email" className="block text-[12px] font-semibold text-[#111111] mb-1.5">
                        Business Email *
                      </label>
                      <input
                        id="home-email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="name@company.com"
                        className="w-full rounded-md border border-[#111111]/18 bg-[#FFFFFF] px-3.5 py-2.5 text-[14px] text-[#111111] focus:border-[#142D20]"
                      />
                    </div>
                    <div>
                      <label htmlFor="home-phone" className="block text-[12px] font-semibold text-[#111111] mb-1.5">
                        Phone / WhatsApp
                      </label>
                      <input
                        id="home-phone"
                        name="phone"
                        type="tel"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+91 / +971 / +44..."
                        className="w-full rounded-md border border-[#111111]/18 bg-[#FFFFFF] px-3.5 py-2.5 text-[14px] text-[#111111] focus:border-[#142D20]"
                      />
                    </div>
                    <div>
                      <label htmlFor="home-country" className="block text-[12px] font-semibold text-[#111111] mb-1.5">
                        Country *
                      </label>
                      <input
                        id="home-country"
                        name="country"
                        type="text"
                        value={form.country}
                        onChange={handleChange}
                        placeholder="Destination country"
                        className="w-full rounded-md border border-[#111111]/18 bg-[#FFFFFF] px-3.5 py-2.5 text-[14px] text-[#111111] focus:border-[#142D20]"
                      />
                    </div>
                    <div>
                      <label htmlFor="home-product" className="block text-[12px] font-semibold text-[#111111] mb-1.5">
                        Product Required
                      </label>
                      <select
                        id="home-product"
                        name="product"
                        value={form.product}
                        onChange={handleChange}
                        className="w-full rounded-md border border-[#111111]/18 bg-[#FFFFFF] px-3.5 py-2.5 text-[14px] text-[#111111] focus:border-[#142D20]"
                      >
                        <option>Grapes</option>
                        <option>Pomegranates</option>
                        <option>Red Onions</option>
                        <option>Turmeric</option>
                        <option>Green Chillies</option>
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="home-quantity" className="block text-[12px] font-semibold text-[#111111] mb-1.5">
                        Quantity
                      </label>
                      <input
                        id="home-quantity"
                        name="quantity"
                        type="text"
                        value={form.quantity}
                        onChange={handleChange}
                        placeholder="e.g., 10 MT / 1 container load / periodic supply"
                        className="w-full rounded-md border border-[#111111]/18 bg-[#FFFFFF] px-3.5 py-2.5 text-[14px] text-[#111111] focus:border-[#142D20]"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="home-requirements" className="block text-[12px] font-semibold text-[#111111] mb-1.5">
                        Additional Requirements
                      </label>
                      <textarea
                        id="home-requirements"
                        name="requirements"
                        rows={3}
                        value={form.requirements}
                        onChange={handleChange}
                        placeholder="Variety, grade, packaging preferences, or destination port..."
                        className="w-full rounded-md border border-[#111111]/18 bg-[#FFFFFF] px-3.5 py-2.5 text-[14px] text-[#111111] focus:border-[#142D20]"
                      />
                    </div>
                  </div>

                  <label className="flex items-start gap-2.5 text-[12.5px] text-[#525852] cursor-pointer pt-1">
                    <input
                      type="checkbox"
                      name="consent"
                      checked={form.consent}
                      onChange={handleChange}
                      className="mt-0.5 h-4 w-4 accent-[#142D20]"
                    />
                    <span>
                      I consent to PR Enterprises using these details solely to respond to this
                      commercial enquiry.
                    </span>
                  </label>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 rounded-md bg-[#142D20] hover:bg-[#0e2017] px-7 py-3 text-[14px] font-semibold text-white transition-colors cursor-pointer disabled:opacity-70"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Validating...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Business Enquiry</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
