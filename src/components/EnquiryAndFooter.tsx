import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ArrowLeft,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  CheckCircle2,
  Loader2,
  AlertCircle,
  Globe2,
  Building2,
  Package,
  Check,
  User,
} from 'lucide-react';
import { images, siteConfig, featuredProducts } from '../data/siteData';
import { PRLogo } from './AgriculturalIcons';
import { submitEnquiry } from '../lib/supabase';

interface EnquiryAndFooterProps {
  prefilledProduct: string;
  hideFooter?: boolean;
}

const buyerTypes = [
  { id: 'International Importer', label: 'International Importer', icon: Globe2 },
  { id: 'Domestic Bulk Buyer', label: 'Domestic Bulk Buyer', icon: Building2 },
  { id: 'Wholesale & Processing', label: 'Wholesale / Processing', icon: Package },
];

const volumeOptions = [
  'Sample Enquiry',
  '1–5 MT',
  '5–20 MT',
  'Full Container / Bulk',
];

export const EnquiryAndFooter: React.FC<EnquiryAndFooterProps> = ({
  prefilledProduct,
  hideFooter = false,
}) => {
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedProducts, setSelectedProducts] = useState<string[]>(['Fresh Green Grapes']);
  const [selectedVolume, setSelectedVolume] = useState<string>('5–20 MT');

  const [form, setForm] = useState({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    country: '',
    buyerType: 'International Importer',
    customQuantity: '',
    requirements: '',
    consent: false,
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [previewSummary, setPreviewSummary] = useState<{
    fullName: string;
    companyName: string;
    buyerType: string;
    products: string[];
    volume: string;
    country: string;
  } | null>(null);

  useEffect(() => {
    if (prefilledProduct && featuredProducts.some((p) => p.name === prefilledProduct)) {
      setSelectedProducts((prev) =>
        prev.includes(prefilledProduct) ? prev : [...prev, prefilledProduct]
      );
      setStep(1);
    }
  }, [prefilledProduct]);

  const toggleProduct = (productName: string) => {
    setError(null);
    setSelectedProducts((prev) => {
      if (prev.includes(productName)) {
        return prev.length > 1 ? prev.filter((p) => p !== productName) : prev;
      }
      return [...prev, productName];
    });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setForm((prev) => ({ ...prev, [name]: checked }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleContinue = () => {
    setError(null);
    if (selectedProducts.length === 0) {
      setError('Please select at least one product to enquire about.');
      return;
    }
    setStep(2);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmittedRef(null);

    if (!form.fullName.trim() || !form.companyName.trim() || !form.email.trim()) {
      setError('Please complete your full name, company name, and business email.');
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      setError('Please enter a valid business email address.');
      return;
    }
    if (!form.consent) {
      setError('Please confirm privacy consent to submit your enquiry.');
      return;
    }

    const volume = form.customQuantity.trim() || selectedVolume;
    setSubmitting(true);
    try {
      const res = await submitEnquiry({
        full_name: form.fullName,
        company_name: form.companyName,
        business_email: form.email,
        phone: form.phone,
        country: form.country.trim() || 'Not specified',
        buyer_type: form.buyerType,
        product_required: selectedProducts.join(', '),
        required_quantity: volume,
        additional_requirements: form.requirements,
      });
      setSubmittedRef(res.referenceCode);
      setPreviewSummary({
        fullName: form.fullName,
        companyName: form.companyName,
        buyerType: form.buyerType,
        products: selectedProducts,
        volume,
        country: form.country.trim() || 'To be confirmed',
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit enquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const resetEnquiry = () => {
    setPreviewSummary(null);
    setSubmittedRef(null);
    setStep(1);
    setError(null);
  };

  const whatsappText = encodeURIComponent(
    `Hello PR Enterprises, I would like to enquire about ${selectedProducts.join(', ')} (${
      form.customQuantity.trim() || selectedVolume
    }) and your agricultural export services.`
  );

  const whatsappHref = siteConfig.whatsappNumber
    ? `https://wa.me/${siteConfig.whatsappNumber.replace(/\D/g, '')}?text=${whatsappText}`
    : '#enquiry';

  const currentYear = new Date().getFullYear();

  return (
    <>
      {/* SECTION 16 — Interactive Commercial Buyer Enquiry (Soft Light Green) */}
      <section id="enquiry" className="bg-botanical-green py-20 lg:py-28">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Live Summary & Contact Info */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-[12.5px] font-semibold uppercase tracking-[0.16em] text-[#31552C] mb-3 flex items-center gap-2">
                  <span className="h-[2px] w-6 bg-[#31552C]" />
                  Commercial Desk
                </p>
                <h2 className="font-display text-[36px] sm:text-[44px] font-bold leading-[1.1] text-[#18231A]">
                  Let&apos;s Grow Together.
                </h2>
                <p className="mt-4 text-[16px] leading-relaxed text-[#60695D]">
                  Select from our 5 core agricultural products, choose your estimated quantity, and
                  send your enquiry in two quick steps.
                </p>
              </div>

              {/* Live Interactive Enquiry Summary Card */}
              <div className="rounded-xl bg-[#31552C] text-[#F4F3E5] p-6 shadow-lg border border-[#31552C]">
                <div className="flex items-center justify-between border-b border-[#E4EDCE]/15 pb-3.5 mb-4">
                  <span className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#E9A044]">
                    Live Enquiry Summary
                  </span>
                  <span className="text-[12px] font-medium text-[#E4EDCE]/80">
                    Step {step} of 2
                  </span>
                </div>

                <div className="space-y-3.5 text-[14px]">
                  <div>
                    <p className="text-[11.5px] uppercase tracking-[0.1em] text-[#E4EDCE]/65">
                      Buyer Profile
                    </p>
                    <p className="font-display font-semibold text-white mt-0.5">{form.buyerType}</p>
                  </div>

                  <div>
                    <p className="text-[11.5px] uppercase tracking-[0.1em] text-[#E4EDCE]/65">
                      Selected Products ({selectedProducts.length})
                    </p>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {selectedProducts.map((p) => (
                        <span
                          key={p}
                          className="inline-flex items-center gap-1 rounded-md bg-[#E4EDCE]/15 border border-[#E4EDCE]/20 px-2.5 py-1 text-[12.5px] font-medium text-[#F4F3E5]"
                        >
                          <Check className="w-3 h-3 text-[#E9A044]" />
                          {p}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[#E4EDCE]/15 flex items-center justify-between">
                    <span className="text-[12px] text-[#E4EDCE]/70">Estimated Volume</span>
                    <span className="font-display font-bold text-[#E9A044]">
                      {form.customQuantity.trim() || selectedVolume}
                    </span>
                  </div>
                </div>
              </div>

              {/* Compact Contact Channels (Hide unconfigured entries) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {siteConfig.phone && (
                  <div className="rounded-lg bg-[#F4F3E5] border border-[#31552C]/10 p-3.5 flex items-center gap-3">
                    <Phone className="w-4 h-4 text-[#31552C] shrink-0" />
                    <div className="min-w-0">
                      <p className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#789B42]">
                        Phone
                      </p>
                      <p className="text-[13px] font-medium text-[#18231A] truncate">
                        {siteConfig.phone}
                      </p>
                    </div>
                  </div>
                )}
                {siteConfig.email && (
                  <div className="rounded-lg bg-[#F4F3E5] border border-[#31552C]/10 p-3.5 flex items-center gap-3">
                    <Mail className="w-4 h-4 text-[#31552C] shrink-0" />
                    <div className="min-w-0">
                      <p className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#789B42]">
                        Email
                      </p>
                      <p className="text-[13px] font-medium text-[#18231A] truncate">
                        {siteConfig.email}
                      </p>
                    </div>
                  </div>
                )}
                <div className="rounded-lg bg-[#F4F3E5] border border-[#31552C]/10 p-3.5 flex items-center gap-3 sm:col-span-2">
                  <MapPin className="w-4 h-4 text-[#31552C] shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#789B42]">
                      Origin &amp; Regional Hubs
                    </p>
                    <p className="text-[13px] font-medium text-[#18231A] truncate">
                      {siteConfig.registeredOffice ?? 'Nashik · Sangli · Manmad, Maharashtra'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Guided Interactive 2-Step Form Card */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl bg-white border border-[#31552C]/12 shadow-xl shadow-[#18231A]/7 p-6 sm:p-9">
                {/* Step Indicator Bar */}
                {!previewSummary && (
                  <div className="mb-7">
                    <div className="flex items-center justify-between text-[13px] font-semibold mb-2.5">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className={`inline-flex items-center gap-2 cursor-pointer ${
                          step === 1 ? 'text-[#31552C]' : 'text-[#789B42]'
                        }`}
                      >
                        <span
                          className={`h-6 w-6 rounded-full text-[11.5px] flex items-center justify-center ${
                            step === 1
                              ? 'bg-[#31552C] text-[#F4F3E5]'
                              : 'bg-[#E4EDCE] text-[#31552C]'
                          }`}
                        >
                          {step > 1 ? <Check className="w-3.5 h-3.5" /> : '1'}
                        </span>
                        Select Products
                      </button>
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className={`inline-flex items-center gap-2 cursor-pointer ${
                          step === 2 ? 'text-[#31552C]' : 'text-[#60695D]'
                        }`}
                      >
                        <span
                          className={`h-6 w-6 rounded-full text-[11.5px] flex items-center justify-center ${
                            step === 2
                              ? 'bg-[#31552C] text-[#F4F3E5]'
                              : 'bg-[#F4F3E5] text-[#60695D]'
                          }`}
                        >
                          2
                        </span>
                        Buyer Details
                      </button>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-[#F4F3E5] overflow-hidden">
                      <motion.div
                        className="h-full bg-[#789B42] rounded-full"
                        animate={{ width: step === 1 ? '50%' : '100%' }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </div>
                  </div>
                )}

                {error && (
                  <div className="mb-5 flex items-start gap-2.5 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-[14px] text-red-800">
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                    <span>{error}</span>
                  </div>
                )}

                {previewSummary ? (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="py-4"
                  >
                    <div className="h-14 w-14 rounded-full bg-[#E4EDCE] text-[#31552C] flex items-center justify-center mb-5">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="font-display text-[26px] font-bold text-[#18231A]">
                      Quotation Request Submitted
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-[#60695D]">
                      Thank you, <strong className="text-[#18231A]">{previewSummary.fullName}</strong>{' '}
                      ({previewSummary.companyName}). Your commercial enquiry has been recorded under
                      reference{' '}
                      <code className="font-bold text-[#142D20] bg-[#E4EBDD] px-2 py-0.5 rounded">
                        {submittedRef}
                      </code>
                      .
                    </p>

                    <div className="mt-6 rounded-xl bg-[#F4F3E5] border border-[#31552C]/12 p-5 space-y-2.5 text-[14px]">
                      <div className="flex justify-between gap-4">
                        <span className="text-[#60695D]">Buyer Type</span>
                        <span className="font-semibold text-[#18231A]">{previewSummary.buyerType}</span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="text-[#60695D]">Products</span>
                        <span className="font-semibold text-[#31552C] text-right">
                          {previewSummary.products.join(', ')}
                        </span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="text-[#60695D]">Estimated Volume</span>
                        <span className="font-semibold text-[#18231A]">{previewSummary.volume}</span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="text-[#60695D]">Destination</span>
                        <span className="font-semibold text-[#18231A]">{previewSummary.country}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={resetEnquiry}
                      className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#31552C] px-6 py-3 text-[14.5px] font-semibold text-[#F4F3E5] hover:bg-[#213b1e] transition-colors cursor-pointer"
                    >
                      Start Another Enquiry
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate>
                    <AnimatePresence mode="wait">
                      {step === 1 ? (
                        <motion.div
                          key="step1"
                          initial={{ opacity: 0, x: -16 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 16 }}
                          transition={{ duration: 0.25 }}
                          className="space-y-7"
                        >
                          {/* Buyer Type Toggle */}
                          <div>
                            <label className="block font-display text-[15px] font-bold text-[#18231A] mb-3">
                              1. Who are you enquiring as?
                            </label>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                              {buyerTypes.map((bt) => {
                                const Icon = bt.icon;
                                const active = form.buyerType === bt.id;
                                return (
                                  <button
                                    key={bt.id}
                                    type="button"
                                    onClick={() => setForm((prev) => ({ ...prev, buyerType: bt.id }))}
                                    className={`flex flex-col items-start gap-2 rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                                      active
                                        ? 'bg-[#E4EDCE]/75 border-[#31552C] ring-1 ring-[#31552C]/20'
                                        : 'bg-[#F4F3E5]/40 border-[#31552C]/12 hover:bg-[#F4F3E5]'
                                    }`}
                                  >
                                    <Icon
                                      className={`w-5 h-5 ${
                                        active ? 'text-[#31552C]' : 'text-[#789B42]'
                                      }`}
                                    />
                                    <span className="text-[13px] font-semibold text-[#18231A] leading-snug">
                                      {bt.label}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {/* Multi-Select 5 Product Visual Chips */}
                          <div>
                            <div className="flex items-baseline justify-between mb-3">
                              <label className="font-display text-[15px] font-bold text-[#18231A]">
                                2. Select products (choose one or more)
                              </label>
                              <span className="text-[12px] font-medium text-[#789B42]">
                                {selectedProducts.length} selected
                              </span>
                            </div>
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                              {featuredProducts.map((prod) => {
                                const selected = selectedProducts.includes(prod.name);
                                return (
                                  <button
                                    key={prod.id}
                                    type="button"
                                    onClick={() => toggleProduct(prod.name)}
                                    className={`group relative rounded-xl overflow-hidden border text-left transition-all cursor-pointer ${
                                      selected
                                        ? 'border-[#31552C] ring-2 ring-[#789B42]/45 shadow-sm'
                                        : 'border-[#31552C]/12 hover:border-[#789B42]/50'
                                    }`}
                                  >
                                    <div className="aspect-[16/10] bg-[#E4EDCE] overflow-hidden relative">
                                      <img
                                        src={prod.image}
                                        alt={prod.imageAlt}
                                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                                      />
                                      <span
                                        className={`absolute top-2 right-2 h-6 w-6 rounded-full flex items-center justify-center transition-colors ${
                                          selected
                                            ? 'bg-[#31552C] text-[#F4F3E5]'
                                            : 'bg-white/85 text-transparent border border-[#31552C]/20'
                                        }`}
                                      >
                                        <Check className="w-3.5 h-3.5" />
                                      </span>
                                    </div>
                                    <div className={`px-3 py-2.5 ${selected ? 'bg-[#E4EDCE]/55' : 'bg-white'}`}>
                                      <p className="font-display text-[13.5px] font-bold text-[#18231A] leading-tight">
                                        {prod.name.replace('Fresh ', '')}
                                      </p>
                                      <p className="text-[11px] text-[#60695D] mt-0.5">
                                        {prod.categoryLabel}
                                      </p>
                                    </div>
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {/* Quantity Quick Selector */}
                          <div>
                            <label className="block font-display text-[15px] font-bold text-[#18231A] mb-3">
                              3. Estimated quantity
                            </label>
                            <div className="flex flex-wrap gap-2 mb-3">
                              {volumeOptions.map((vol) => {
                                const active = selectedVolume === vol && !form.customQuantity.trim();
                                return (
                                  <button
                                    key={vol}
                                    type="button"
                                    onClick={() => {
                                      setSelectedVolume(vol);
                                      setForm((prev) => ({ ...prev, customQuantity: '' }));
                                    }}
                                    className={`px-4 py-2 rounded-full text-[13px] font-semibold transition-colors cursor-pointer ${
                                      active
                                        ? 'bg-[#31552C] text-[#F4F3E5]'
                                        : 'bg-[#F4F3E5] text-[#18231A] hover:bg-[#E4EDCE]'
                                    }`}
                                  >
                                    {vol}
                                  </button>
                                );
                              })}
                            </div>
                            <input
                              name="customQuantity"
                              type="text"
                              value={form.customQuantity}
                              onChange={handleChange}
                              placeholder="Or type a custom quantity (e.g., 12 MT, 2x40ft container)..."
                              className="w-full rounded-lg border border-[#31552C]/15 bg-[#F4F3E5]/35 px-3.5 py-2.5 text-[14px] text-[#18231A] focus:border-[#789B42] focus:bg-white transition-colors"
                            />
                          </div>

                          <div className="pt-2">
                            <button
                              type="button"
                              onClick={handleContinue}
                              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-md bg-[#31552C] px-7 py-3.5 text-[15px] font-semibold text-[#F4F3E5] hover:bg-[#213b1e] transition-colors cursor-pointer"
                            >
                              Continue to Buyer Details
                              <ArrowRight className="w-4 h-4" />
                            </button>
                          </div>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="step2"
                          initial={{ opacity: 0, x: 16 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -16 }}
                          transition={{ duration: 0.25 }}
                        >
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label htmlFor="fullName" className="block text-[13px] font-semibold text-[#18231A] mb-1.5">
                                Full Name *
                              </label>
                              <div className="relative">
                                <User className="w-4 h-4 text-[#789B42] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                                <input
                                  id="fullName"
                                  name="fullName"
                                  type="text"
                                  required
                                  value={form.fullName}
                                  onChange={handleChange}
                                  placeholder="Your full name"
                                  className="w-full rounded-lg border border-[#31552C]/20 bg-[#F4F3E5]/35 pl-10 pr-3.5 py-2.5 text-[14.5px] text-[#18231A] focus:border-[#789B42] focus:bg-white transition-colors"
                                />
                              </div>
                            </div>
                            <div>
                              <label htmlFor="companyName" className="block text-[13px] font-semibold text-[#18231A] mb-1.5">
                                Company Name *
                              </label>
                              <div className="relative">
                                <Building2 className="w-4 h-4 text-[#789B42] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                                <input
                                  id="companyName"
                                  name="companyName"
                                  type="text"
                                  required
                                  value={form.companyName}
                                  onChange={handleChange}
                                  placeholder="Your organization"
                                  className="w-full rounded-lg border border-[#31552C]/20 bg-[#F4F3E5]/35 pl-10 pr-3.5 py-2.5 text-[14.5px] text-[#18231A] focus:border-[#789B42] focus:bg-white transition-colors"
                                />
                              </div>
                            </div>
                            <div>
                              <label htmlFor="email" className="block text-[13px] font-semibold text-[#18231A] mb-1.5">
                                Business Email *
                              </label>
                              <div className="relative">
                                <Mail className="w-4 h-4 text-[#789B42] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                                <input
                                  id="email"
                                  name="email"
                                  type="email"
                                  required
                                  value={form.email}
                                  onChange={handleChange}
                                  placeholder="name@company.com"
                                  className="w-full rounded-lg border border-[#31552C]/20 bg-[#F4F3E5]/35 pl-10 pr-3.5 py-2.5 text-[14.5px] text-[#18231A] focus:border-[#789B42] focus:bg-white transition-colors"
                                />
                              </div>
                            </div>
                            <div>
                              <label htmlFor="phone" className="block text-[13px] font-semibold text-[#18231A] mb-1.5">
                                Phone with Country Code
                              </label>
                              <div className="relative">
                                <Phone className="w-4 h-4 text-[#789B42] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                                <input
                                  id="phone"
                                  name="phone"
                                  type="tel"
                                  value={form.phone}
                                  onChange={handleChange}
                                  placeholder="+91 / +971 / +44..."
                                  className="w-full rounded-lg border border-[#31552C]/20 bg-[#F4F3E5]/35 pl-10 pr-3.5 py-2.5 text-[14.5px] text-[#18231A] focus:border-[#789B42] focus:bg-white transition-colors"
                                />
                              </div>
                            </div>
                            <div className="sm:col-span-2">
                              <label htmlFor="country" className="block text-[13px] font-semibold text-[#18231A] mb-1.5">
                                Destination Country &amp; Port
                              </label>
                              <div className="relative">
                                <Globe2 className="w-4 h-4 text-[#789B42] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                                <input
                                  id="country"
                                  name="country"
                                  type="text"
                                  value={form.country}
                                  onChange={handleChange}
                                  placeholder="e.g., UAE — Jebel Ali Port"
                                  className="w-full rounded-lg border border-[#31552C]/20 bg-[#F4F3E5]/35 pl-10 pr-3.5 py-2.5 text-[14.5px] text-[#18231A] focus:border-[#789B42] focus:bg-white transition-colors"
                                />
                              </div>
                            </div>
                            <div className="sm:col-span-2">
                              <label htmlFor="requirements" className="block text-[13px] font-semibold text-[#18231A] mb-1.5">
                                Packaging &amp; Additional Requirements
                              </label>
                              <textarea
                                id="requirements"
                                name="requirements"
                                rows={3}
                                value={form.requirements}
                                onChange={handleChange}
                                placeholder="Share preferred varieties, grades, packaging preferences, or sample requests..."
                                className="w-full rounded-lg border border-[#31552C]/20 bg-[#F4F3E5]/35 px-3.5 py-2.5 text-[14.5px] text-[#18231A] focus:border-[#789B42] focus:bg-white transition-colors"
                              />
                            </div>
                          </div>

                          <label className="mt-5 flex items-start gap-3 text-[13px] text-[#60695D] cursor-pointer">
                            <input
                              type="checkbox"
                              name="consent"
                              checked={form.consent}
                              onChange={handleChange}
                              className="mt-0.5 h-4 w-4 rounded border-[#31552C]/30 accent-[#31552C]"
                            />
                            <span>
                              I agree to allow PR Enterprises to use these details solely to respond
                              to my commercial business enquiry.
                            </span>
                          </label>

                          <div className="mt-6 flex flex-wrap items-center gap-3">
                            <button
                              type="button"
                              onClick={() => setStep(1)}
                              className="inline-flex items-center gap-2 rounded-md border border-[#31552C]/25 bg-[#F4F3E5] px-5 py-3.5 text-[14.5px] font-semibold text-[#31552C] hover:bg-[#E4EDCE] transition-colors cursor-pointer"
                            >
                              <ArrowLeft className="w-4 h-4" />
                              Back
                            </button>
                            <button
                              type="submit"
                              disabled={submitting}
                              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 rounded-md bg-[#31552C] px-7 py-3.5 text-[15px] font-semibold text-[#F4F3E5] hover:bg-[#213b1e] transition-colors disabled:opacity-70 cursor-pointer"
                            >
                              {submitting ? (
                                <>
                                  <Loader2 className="w-4 h-4 animate-spin" />
                                  Validating Enquiry...
                                </>
                              ) : (
                                <>
                                  Submit Business Enquiry
                                  <ArrowRight className="w-4 h-4" />
                                </>
                              )}
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 17 — Final Business CTA */}
      {!hideFooter && (
        <>
      <section className="relative py-24 overflow-hidden bg-[#18231A]">
        <img
          src={images.heroVineyard}
          alt="Sunlit Indian agricultural fields"
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-[#31552C]/82" />
        <div className="relative z-10 mx-auto max-w-[920px] px-4 sm:px-6 text-center">
          <h2 className="font-display text-[36px] sm:text-[48px] font-bold leading-[1.1] text-white">
            Your Next Business Partnership
            <br />
            Starts Here.
          </h2>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#enquiry"
              className="inline-flex items-center gap-2 rounded-md bg-[#E9A044] px-7 py-3.5 text-[15px] font-semibold text-[#18231A] hover:bg-[#dfa042] transition-colors"
            >
              Request a Quote
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={whatsappHref}
              target={siteConfig.whatsappNumber ? '_blank' : undefined}
              rel={siteConfig.whatsappNumber ? 'noreferrer' : undefined}
              className="inline-flex items-center gap-2 rounded-md border border-[#E4EDCE]/50 px-7 py-3.5 text-[15px] font-semibold text-[#F4F3E5] hover:bg-[#E4EDCE] hover:text-[#18231A] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Connect on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 18 — Corporate Footer (Deep Forest Green, 5 Columns) */}
      <footer className="bg-[#213b1e] text-[#F4F3E5]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 pt-16 pb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#E4EDCE]/12">
            {/* Col 1 — Company */}
            <div className="lg:col-span-4">
              <PRLogo variant="light" />
              <p className="mt-4 text-[14px] leading-relaxed text-[#E4EDCE]/80 max-w-[300px]">
                Indian commercial B2B agricultural products and spices exporter connecting global
                and domestic buyers with India&apos;s diverse produce.
              </p>
            </div>

            {/* Col 2 — Our Products */}
            <div className="lg:col-span-2">
              <h3 className="font-display text-[13px] font-semibold uppercase tracking-[0.14em] text-[#E9A044] mb-4">
                Our Products
              </h3>
              <ul className="space-y-2.5 text-[14px] text-[#E4EDCE]/80">
                <li><a href="#featured-products" className="hover:text-white transition-colors">Grapes</a></li>
                <li><a href="#featured-products" className="hover:text-white transition-colors">Pomegranates</a></li>
                <li><a href="#featured-products" className="hover:text-white transition-colors">Onions</a></li>
                <li><a href="#featured-products" className="hover:text-white transition-colors">Turmeric</a></li>
                <li><a href="#featured-products" className="hover:text-white transition-colors">Chillies</a></li>
              </ul>
            </div>

            {/* Col 3 — Company Information */}
            <div className="lg:col-span-2">
              <h3 className="font-display text-[13px] font-semibold uppercase tracking-[0.14em] text-[#E9A044] mb-4">
                Company
              </h3>
              <ul className="space-y-2.5 text-[14px] text-[#E4EDCE]/80">
                <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#infrastructure" className="hover:text-white transition-colors">Infrastructure</a></li>
                <li><a href="#quality" className="hover:text-white transition-colors">Quality &amp; Compliance</a></li>
                <li><a href="#gallery" className="hover:text-white transition-colors">Gallery</a></li>
                <li><a href="#faq" className="hover:text-white transition-colors">FAQ</a></li>
              </ul>
            </div>

            {/* Col 4 — Export Solutions */}
            <div className="lg:col-span-2">
              <h3 className="font-display text-[13px] font-semibold uppercase tracking-[0.14em] text-[#E9A044] mb-4">
                Export Solutions
              </h3>
              <ul className="space-y-2.5 text-[14px] text-[#E4EDCE]/80">
                <li><a href="#process" className="hover:text-white transition-colors">Export Process</a></li>
                <li><a href="#packaging" className="hover:text-white transition-colors">Packaging</a></li>
                <li><a href="#packaging" className="hover:text-white transition-colors">Logistics</a></li>
                <li><a href="#global-markets" className="hover:text-white transition-colors">Global Markets</a></li>
                <li><a href="#enquiry" className="hover:text-white transition-colors">Request a Quote</a></li>
              </ul>
            </div>

            {/* Col 5 — Contact */}
            <div className="lg:col-span-2">
              <h3 className="font-display text-[13px] font-semibold uppercase tracking-[0.14em] text-[#E9A044] mb-4">
                Contact
              </h3>
              <ul className="space-y-2.5 text-[14px] text-[#E4EDCE]/80">
                {siteConfig.phone && <li>{siteConfig.phone}</li>}
                {siteConfig.email && <li>{siteConfig.email}</li>}
                <li>{siteConfig.registeredOffice ?? 'Nashik · Sangli · Manmad, India'}</li>
                <li>
                  <a href="#locations" className="hover:text-white transition-colors underline underline-offset-4">
                    Locations &amp; Directions
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 pb-6 sm:pb-0 sm:pr-20 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-[#E4EDCE]/70">
            <p>© {currentYear} PR Enterprises. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-5">
              <a href="#enquiry" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#enquiry" className="hover:text-white transition-colors">Terms &amp; Conditions</a>
              <span>
                Designed &amp; Developed by{' '}
                <a
                  href="https://www.uxgstudio.in"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#E9A044] hover:underline font-medium"
                >
                  UXG Studio
                </a>
              </span>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Quick-Enquiry Button */}
      <a
        href={whatsappHref}
        target={siteConfig.whatsappNumber ? '_blank' : undefined}
        rel={siteConfig.whatsappNumber ? 'noreferrer' : undefined}
        aria-label="Connect with PR Enterprises on WhatsApp"
        title="Connect on WhatsApp"
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 h-12 w-12 sm:h-14 sm:w-14 rounded-full bg-[#25D366] hover:bg-[#1fb858] text-white shadow-xl flex items-center justify-center transition-transform duration-200 hover:scale-105"
      >
        <MessageCircle className="w-7 h-7 fill-white/15" />
      </a>
        </>
      )}
    </>
  );
};
