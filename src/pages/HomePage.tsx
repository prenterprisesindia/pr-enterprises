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
  { label: 'Buyer Enquiry', Icon: MessageSquare },
  { label: 'Product Sourcing', Icon: Sprout },
  { label: 'Quality Inspection', Icon: ShieldCheck },
  { label: 'Processing & Packaging', Icon: Package },
  { label: 'Documentation', Icon: FileText },
  { label: 'Shipment Coordination', Icon: Truck },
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

      {/* 3. Company Introduction — Pure-White Two-Column Editorial Band */}
      <section aria-label="About PR Enterprises" className="bg-[#FFFFFF] py-18 sm:py-22 lg:py-26">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start lg:items-center">
            <div className="lg:col-span-5">
              <h2 className="font-display font-bold text-[#111111] text-[34px] sm:text-[42px] lg:text-[46px] leading-[1.06] tracking-[-0.03em]">
                Indian Origins.
                <br />
                Global Outlook.
              </h2>
            </div>

            <div className="lg:col-span-7 lg:border-l lg:border-[#111111]/12 lg:pl-12">
              <p className="text-[16px] sm:text-[17.5px] leading-[1.68] text-[#111111]/82 max-w-[640px]">
                PR Enterprises connects international and domestic buyers with India&apos;s
                agricultural products, including grapes, pomegranates, onions, turmeric and
                chillies.
              </p>
              <p className="mt-4 text-[16px] sm:text-[17.5px] leading-[1.68] text-[#525852] max-w-[640px]">
                Our focus is on professional export coordination, product quality and long-term
                commercial relationships.
              </p>
              <Link
                to="/about"
                className="mt-7 inline-flex items-center gap-2 pb-1 border-b border-[#111111] text-[14px] font-semibold text-[#111111] hover:text-[#142D20] hover:border-[#C51E28] transition-colors group"
              >
                <span>Discover Our Company</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Full-Width Cinematic Infrastructure Band — From Origin to Destination. */}
      <section
        aria-label="Infrastructure — From Origin to Destination"
        className="relative w-full min-h-[420px] sm:min-h-[470px] lg:min-h-[500px] overflow-hidden bg-[#142D20] flex items-center"
      >
        <img
          src="/images/infra-facility.jpg"
          alt="Agricultural sorting, grading and export packaging operations"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#142D20]/94 via-[#142D20]/70 to-[#142D20]/20"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-10 py-16 sm:py-20">
          <div className="max-w-[600px]">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#E4EBDD]/80 mb-3">
              Operations &amp; Handling
            </p>
            <h2 className="font-display font-bold text-white text-[38px] sm:text-[48px] lg:text-[56px] leading-[1.04] tracking-[-0.03em]">
              From Origin to
              <br />
              Destination.
            </h2>
            <p className="mt-4 text-[15.5px] sm:text-[17px] leading-relaxed text-[#E4EBDD]/90 max-w-[490px]">
              Structured sorting, grading, quality inspection, export packaging, storage, and
              dispatch coordination for international and domestic trade.
            </p>

            {/* Clean Inline Direct Links */}
            <div className="mt-9 flex flex-wrap items-center gap-x-5 sm:gap-x-6 gap-y-3 text-[13px] sm:text-[13.5px] font-semibold text-white">
              {[
                { label: 'Quality & Compliance', to: '/export-solutions' },
                { label: 'Packaging Solutions', to: '/infrastructure' },
                { label: 'Logistics', to: '/infrastructure' },
                { label: 'Infrastructure', to: '/infrastructure' },
              ].map((link, idx) => (
                <Link
                  key={link.label}
                  to={link.to}
                  className={`group inline-flex items-center gap-1.5 pb-1 border-b border-white/40 hover:border-white transition-colors ${
                    idx > 0 ? 'sm:pl-6 sm:border-l sm:border-l-white/25' : ''
                  }`}
                >
                  <span>{link.label}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              ))}
            </div>
            </div>
        </div>
      </section>

      {/* 5. Light Sage Green (#E4EBDD) — Capabilities, Export Workflow & Maharashtra Location */}
      <section className="bg-[#E4EBDD] text-[#111111] py-18 sm:py-22 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
            {/* Left Column: Capabilities + Connected 6-Step Export Workflow */}
            <div className="lg:col-span-7 lg:pr-8 lg:border-r lg:border-[#142D20]/15">
              {/* Supporting Business Capabilities */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pb-10 border-b border-[#142D20]/12">
                {capabilities.map((cap) => {
                  const Icon = cap.Icon;
                  return (
                    <div key={cap.title}>
                      <Icon className="w-5 h-5 text-[#142D20] mb-3" strokeWidth={1.7} />
                      <h3 className="font-display text-[17px] font-bold text-[#111111]">
                        {cap.title}
                      </h3>
                      <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#525852]">
                        {cap.desc}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Visually Connected 6-Step Export Workflow */}
              <div className="pt-10">
                <p className="eyebrow mb-2">Our Export Process</p>
                <h2 className="font-display text-[26px] sm:text-[30px] font-bold text-[#111111] mb-8">
                  Six Disciplined Stages.
                </h2>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-8 gap-x-4">
                  {processSteps.map((step, idx) => {
                    const Icon = step.Icon;
                    return (
                      <div key={step.label} className="relative flex flex-col items-start">
                        <div className="flex items-center gap-3 w-full">
                          <span className="h-12 w-12 rounded-full bg-[#FFFFFF] border border-[#142D20]/12 text-[#142D20] flex items-center justify-center shrink-0">
                            <Icon className="w-5 h-5" strokeWidth={1.65} />
                          </span>
                          {idx < processSteps.length - 1 && (
                            <span
                              aria-hidden="true"
                              className="hidden sm:block flex-1 h-px bg-[#142D20]/18"
                            />
                          )}
                        </div>
                        <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.12em] text-[#525852]">
                          0{idx + 1}
                        </p>
                        <p className="mt-0.5 text-[13.5px] font-semibold text-[#111111] leading-snug">
                          {step.label}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Column: Location — Maharashtra, India + Neutral World Map */}
            <div className="lg:col-span-5 lg:pl-2">
              <p className="eyebrow mb-2">Our Location</p>
              <h2 className="font-display text-[30px] sm:text-[36px] font-bold text-[#111111] leading-[1.1]">
                Maharashtra, India.
              </h2>
              <p className="mt-3 text-[14.5px] leading-relaxed text-[#525852]">
                Coordinating sourcing and trade operations across key regional centers including{' '}
                <strong className="text-[#111111]">Nashik, Sangli, and Manmad</strong>.
              </p>

              {/* Honest Verified Location Slots */}
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3 text-[12px] text-[#111111]">
                <div className="border-t border-[#142D20]/20 pt-2.5">
                  <p className="font-bold">Registered Office</p>
                  <p className="text-[#525852] mt-0.5">Address on enquiry</p>
                </div>
                <div className="border-t border-[#142D20]/20 pt-2.5">
                  <p className="font-bold">Processing Facility</p>
                  <p className="text-[#525852] mt-0.5">Verified on request</p>
                </div>
                <div className="border-t border-[#142D20]/20 pt-2.5">
                  <p className="font-bold">Packaging Unit</p>
                  <p className="text-[#525852] mt-0.5">Verified on request</p>
                </div>
              </div>

              {/* Clean Natural Earth World Map (India Highlighted, Zero Fabricated Routes) */}
              <div className="mt-6">
                <WorldExportMap />
                <p className="mt-1.5 text-[11px] text-[#525852] flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#C51E28] shrink-0" />
                  Origin: India · Verified export destinations confirmed per enquiry
                </p>
              </div>

              {/* Direct Actions */}
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Maharashtra,India"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-[#142D20] px-5 py-2.5 text-[13px] font-semibold text-white hover:bg-[#0e2017] transition-colors"
                >
                  <span>Get Directions</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <Link
                  to="/locations"
                  className="inline-flex items-center gap-1.5 pb-1 border-b border-[#111111] text-[13px] font-semibold text-[#111111] hover:border-[#C51E28] transition-colors"
                >
                  <span>View Interactive Maps</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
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
