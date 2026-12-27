import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  Globe2,
  Building2,
  Package,
  Check,
  CheckCircle2,
  Loader2,
  AlertCircle,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { Link } from '../lib/router';
import { featuredProducts } from '../data/siteData';
import { submitEnquiry } from '../lib/supabase';

interface QuotePageProps {
  prefilledProduct?: string;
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

export const QuotePage: React.FC<QuotePageProps> = ({ prefilledProduct = '' }) => {
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedProducts, setSelectedProducts] = useState<string[]>([
    'Fresh Green Grapes',
  ]);
  const [selectedVolume, setSelectedVolume] = useState<string>('5–20 MT');

  const [form, setForm] = useState({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    country: '',
    destinationPort: '',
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
    const combinedRequirements = [
      form.destinationPort.trim()
        ? `Destination City / Port: ${form.destinationPort.trim()}`
        : '',
      form.requirements.trim(),
    ]
      .filter(Boolean)
      .join('\n');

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
        additional_requirements: combinedRequirements,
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
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to submit enquiry. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setPreviewSummary(null);
    setError(null);
    setStep(1);
    setForm((prev) => ({
      ...prev,
      customQuantity: '',
      requirements: '',
      consent: false,
    }));
  };

  return (
    <div className="bg-[#FFFFFF] text-[#111111]">
      {/* 1. Clean Top Header (#FFFFFF) */}
      <section className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10 pt-12 pb-12 border-b border-[#111111]/10">
        <div className="flex flex-wrap items-center gap-2 text-[12.5px] text-[#525852] mb-5">
          <Link to="/" className="hover:text-[#142D20]">
            Home
          </Link>
          <span>/</span>
          <span className="text-[#111111] font-medium">Request a Quote</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#142D20] mb-3">
              <span className="h-1.5 w-6 bg-[#C51E28] inline-block" />
              Commercial Desk · B2B Quotation
            </div>
            <h1 className="font-display text-[38px] sm:text-[52px] font-bold leading-[1.04] tracking-[-0.03em] text-[#111111]">
              Request a Business Quotation.
            </h1>
          </div>
          <p className="lg:col-span-5 text-[15.5px] leading-relaxed text-[#525852]">
            Select one or more commodities from our five-product portfolio, specify
            estimated volume, and submit your trade requirements in two quick steps.
          </p>
        </div>
      </section>

      {/* 2. Interactive 2-Step Quotation Builder (#E4EBDD) */}
      <section className="bg-[#E4EBDD] py-14 lg:py-20">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Live Enquiry Summary + Regional Hubs */}
          <div className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
            <div className="rounded-xl bg-[#142D20] text-white p-6 shadow-sm">
              <div className="flex items-center justify-between border-b border-white/15 pb-3.5">
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#E4EBDD]/80">
                  Live Enquiry Summary
                </span>
                <span className="text-[12px] font-semibold text-[#E4EBDD]">
                  Step {step} of 2
                </span>
              </div>

              <div className="mt-4 space-y-4">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#E4EBDD]/70">
                    Buyer Profile
                  </p>
                  <p className="mt-0.5 text-[15px] font-semibold text-white">
                    {form.buyerType}
                  </p>
                </div>

                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#E4EBDD]/70">
                    Selected Products ({selectedProducts.length})
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {selectedProducts.map((prod) => (
                      <span
                        key={prod}
                        className="inline-flex items-center gap-1 rounded-md bg-white/15 px-2.5 py-1 text-[12.5px] font-medium text-white"
                      >
                        <Check className="w-3 h-3 text-[#E4EBDD]" />
                        {prod}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-white/15 flex items-center justify-between text-[13.5px]">
                  <span className="text-[#E4EBDD]/80">Estimated Volume</span>
                  <span className="font-bold text-white">
                    {form.customQuantity.trim() || selectedVolume}
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-white border border-[#142D20]/10 p-5 space-y-3.5">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C51E28] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[13.5px] font-bold text-[#111111]">
                    Maharashtra Sourcing Hubs
                  </p>
                  <p className="text-[13px] text-[#525852] mt-0.5">
                    Nashik · Sangli · Manmad, India
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 pt-3 border-t border-[#111111]/10">
                <ShieldCheck className="w-4 h-4 text-[#142D20] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[13.5px] font-bold text-[#111111]">
                    Direct Commercial Review
                  </p>
                  <p className="text-[13px] text-[#525852] mt-0.5">
                    Each submission generates a unique reference ID for tracking
                    with our export team.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Form Card */}
          <div className="lg:col-span-8 rounded-xl bg-white border border-[#142D20]/10 p-6 sm:p-8 shadow-sm">
            {submittedRef && previewSummary ? (
              <div className="py-4">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#E4EBDD] text-[#142D20] mb-4">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#142D20]">
                  Enquiry Recorded
                </p>
                <h2 className="font-display text-[28px] sm:text-[32px] font-bold text-[#111111] mt-1">
                  Thank you, {previewSummary.fullName}.
                </h2>
                <p className="mt-2 text-[15px] text-[#525852] leading-relaxed">
                  Your commercial quotation request has been saved with reference{' '}
                  <strong className="font-bold text-[#142D20]">{submittedRef}</strong>.
                </p>

                <div className="mt-6 rounded-xl bg-[#E4EBDD]/55 border border-[#142D20]/15 p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13.5px]">
                  <div>
                    <span className="text-[#525852] block">Company</span>
                    <strong className="text-[#111111]">{previewSummary.companyName}</strong>
                  </div>
                  <div>
                    <span className="text-[#525852] block">Buyer Type</span>
                    <strong className="text-[#111111]">{previewSummary.buyerType}</strong>
                  </div>
                  <div>
                    <span className="text-[#525852] block">Products</span>
                    <strong className="text-[#111111]">
                      {previewSummary.products.join(', ')}
                    </strong>
                  </div>
                  <div>
                    <span className="text-[#525852] block">Volume &amp; Destination</span>
                    <strong className="text-[#111111]">
                      {previewSummary.volume} · {previewSummary.country}
                    </strong>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-2 rounded-md bg-[#142D20] px-5 py-3 text-[14px] font-semibold text-white hover:bg-[#1e422f] transition-colors cursor-pointer"
                  >
                    <span>Submit Another Enquiry</span>
                  </button>
                  <Link
                    to="/products"
                    className="inline-flex items-center gap-2 rounded-md border border-[#142D20]/25 px-5 py-3 text-[14px] font-semibold text-[#111111] hover:border-[#142D20] transition-colors"
                  >
                    <span>Browse Products</span>
                  </Link>
                </div>
              </div>
            ) : (
              <>
                {/* Step Progress Header */}
                <div className="pb-5 border-b border-[#111111]/10">
                  <div className="flex items-center justify-between text-[13px] font-semibold mb-3">
                    <span
                      className={
                        step === 1 ? 'text-[#142D20]' : 'text-[#525852]'
                      }
                    >
                      01 · Select Products &amp; Volume
                    </span>
                    <span
                      className={
                        step === 2 ? 'text-[#142D20]' : 'text-[#525852]'
                      }
                    >
                      02 · Buyer &amp; Destination Details
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-[#E4EBDD] overflow-hidden">
                    <div
                      className={`h-full bg-[#142D20] transition-all duration-300 ${
                        step === 1 ? 'w-1/2' : 'w-full'
                      }`}
                    />
                  </div>
                </div>

                {error && (
                  <div className="mt-5 flex items-start gap-2.5 rounded-lg border border-[#C51E28]/30 bg-[#C51E28]/5 px-4 py-3 text-[13.5px] text-[#C51E28]">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{error}</span>
                  </div>
                )}

                {step === 1 ? (
                  <div className="mt-6 space-y-7">
                    {/* Buyer Profile */}
                    <div>
                      <label className="block text-[13px] font-bold uppercase tracking-[0.1em] text-[#111111] mb-3">
                        1. Who are you enquiring as?
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {buyerTypes.map(({ id, label, icon: Icon }) => {
                          const active = form.buyerType === id;
                          return (
                            <button
                              key={id}
                              type="button"
                              aria-pressed={active}
                              onClick={() =>
                                setForm((prev) => ({ ...prev, buyerType: id }))
                              }
                              className={`flex items-center gap-2.5 rounded-lg border p-3.5 text-left text-[13.5px] font-semibold transition-all cursor-pointer ${
                                active
                                  ? 'bg-[#142D20] text-white border-[#142D20]'
                                  : 'bg-white text-[#111111] border-[#111111]/15 hover:border-[#142D20]/40'
                              }`}
                            >
                              <Icon className="w-4 h-4 shrink-0" />
                              <span>{label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Multi-product selector */}
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <label className="text-[13px] font-bold uppercase tracking-[0.1em] text-[#111111]">
                          2. Select products (choose one or more)
                        </label>
                        <span className="text-[12.5px] font-semibold text-[#142D20]">
                          {selectedProducts.length} selected
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {featuredProducts.map((product) => {
                          const isSelected = selectedProducts.includes(product.name);
                          return (
                            <button
                              key={product.id}
                              type="button"
                              aria-pressed={isSelected}
                              onClick={() => toggleProduct(product.name)}
                              className={`group relative overflow-hidden rounded-xl border text-left transition-all cursor-pointer ${
                                isSelected
                                  ? 'border-[#142D20] ring-2 ring-[#142D20]/20 bg-[#E4EBDD]/35'
                                  : 'border-[#111111]/12 bg-white hover:border-[#142D20]/35'
                              }`}
                            >
                              <div className="relative h-28 overflow-hidden">
                                <img
                                  src={product.image}
                                  alt={product.imageAlt || product.name}
                                  className="w-full h-full object-cover"
                                />
                                <span
                                  className={`absolute top-2.5 right-2.5 h-6 w-6 rounded-full flex items-center justify-center border ${
                                    isSelected
                                      ? 'bg-[#142D20] border-[#142D20] text-white'
                                      : 'bg-white/90 border-[#111111]/20 text-transparent'
                                  }`}
                                >
                                  <Check className="w-3.5 h-3.5" />
                                </span>
                              </div>
                              <div className="p-3">
                                <p className="font-display text-[15px] font-bold text-[#111111]">
                                  {product.name}
                                </p>
                                <p className="text-[12px] text-[#525852]">
                                  {product.categoryLabel}
                                </p>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Volume */}
                    <div>
                      <label className="block text-[13px] font-bold uppercase tracking-[0.1em] text-[#111111] mb-3">
                        3. Estimated Order Volume
                      </label>
                      <div className="flex flex-wrap gap-2.5">
                        {volumeOptions.map((vol) => {
                          const active = selectedVolume === vol;
                          return (
                            <button
                              key={vol}
                              type="button"
                              aria-pressed={active}
                              onClick={() => setSelectedVolume(vol)}
                              className={`rounded-full px-4 py-2 text-[13px] font-semibold transition-all cursor-pointer ${
                                active
                                  ? 'bg-[#142D20] text-white'
                                  : 'bg-[#E4EBDD]/70 text-[#142D20] hover:bg-[#E4EBDD]'
                              }`}
                            >
                              {vol}
                            </button>
                          );
                        })}
                      </div>
                      <input
                        type="text"
                        name="customQuantity"
                        value={form.customQuantity}
                        onChange={handleChange}
                        placeholder="Optional: exact quantity (e.g., 2 × 40ft Reefer, 15 MT)"
                        className="mt-3 w-full rounded-lg border border-[#111111]/15 px-4 py-2.5 text-[14px] text-[#111111] placeholder:text-[#525852]/70 focus:border-[#142D20] focus:outline-none"
                      />
                    </div>

                    <div className="pt-2 flex justify-end">
                      <button
                        type="button"
                        onClick={handleContinue}
                        className="inline-flex items-center gap-2 rounded-md bg-[#142D20] px-6 py-3.5 text-[14px] font-semibold text-white hover:bg-[#1e422f] transition-colors cursor-pointer"
                      >
                        <span>Continue to Buyer Details</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[12.5px] font-semibold text-[#111111] mb-1.5">
                          Full Name <span className="text-[#C51E28]">*</span>
                        </label>
                        <input
                          type="text"
                          name="fullName"
                          required
                          value={form.fullName}
                          onChange={handleChange}
                          placeholder="Your full name"
                          className="w-full rounded-lg border border-[#111111]/15 px-3.5 py-2.5 text-[14px] focus:border-[#142D20] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[12.5px] font-semibold text-[#111111] mb-1.5">
                          Company Name <span className="text-[#C51E28]">*</span>
                        </label>
                        <input
                          type="text"
                          name="companyName"
                          required
                          value={form.companyName}
                          onChange={handleChange}
                          placeholder="Registered business name"
                          className="w-full rounded-lg border border-[#111111]/15 px-3.5 py-2.5 text-[14px] focus:border-[#142D20] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[12.5px] font-semibold text-[#111111] mb-1.5">
                          Business Email <span className="text-[#C51E28]">*</span>
                        </label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={form.email}
                          onChange={handleChange}
                          placeholder="procurement@company.com"
                          className="w-full rounded-lg border border-[#111111]/15 px-3.5 py-2.5 text-[14px] focus:border-[#142D20] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[12.5px] font-semibold text-[#111111] mb-1.5">
                          Phone / WhatsApp (with country code)
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="+971 / +44 / +91 ..."
                          className="w-full rounded-lg border border-[#111111]/15 px-3.5 py-2.5 text-[14px] focus:border-[#142D20] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[12.5px] font-semibold text-[#111111] mb-1.5">
                          Destination Country
                        </label>
                        <input
                          type="text"
                          name="country"
                          value={form.country}
                          onChange={handleChange}
                          placeholder="e.g., UAE, Netherlands, UK, India"
                          className="w-full rounded-lg border border-[#111111]/15 px-3.5 py-2.5 text-[14px] focus:border-[#142D20] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[12.5px] font-semibold text-[#111111] mb-1.5">
                          Destination City / Port
                        </label>
                        <input
                          type="text"
                          name="destinationPort"
                          value={form.destinationPort}
                          onChange={handleChange}
                          placeholder="e.g., Jebel Ali, Rotterdam, Mumbai"
                          className="w-full rounded-lg border border-[#111111]/15 px-3.5 py-2.5 text-[14px] focus:border-[#142D20] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[12.5px] font-semibold text-[#111111] mb-1.5">
                        Packaging, Grade &amp; Delivery Requirements
                      </label>
                      <textarea
                        name="requirements"
                        rows={4}
                        value={form.requirements}
                        onChange={handleChange}
                        placeholder="Share preferred carton/bag size, variety, target delivery window, or inspection requirements..."
                        className="w-full rounded-lg border border-[#111111]/15 px-3.5 py-2.5 text-[14px] focus:border-[#142D20] focus:outline-none"
                      />
                    </div>

                    <label className="flex items-start gap-2.5 text-[13px] text-[#525852] cursor-pointer">
                      <input
                        type="checkbox"
                        name="consent"
                        checked={form.consent}
                        onChange={handleChange}
                        className="mt-0.5 h-4 w-4 rounded border-[#111111]/25 accent-[#142D20]"
                      />
                      <span>
                        I consent to PR Enterprises reviewing these business details to
                        respond to my commercial quotation enquiry in line with the{' '}
                        <Link
                          to="/privacy-policy"
                          className="font-semibold text-[#142D20] underline"
                        >
                          Privacy Policy
                        </Link>
                        .
                      </span>
                    </label>

                    <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="inline-flex items-center gap-1.5 rounded-md border border-[#111111]/20 px-4 py-3 text-[13.5px] font-semibold text-[#111111] hover:border-[#142D20] transition-colors cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Back</span>
                      </button>

                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex items-center gap-2 rounded-md bg-[#142D20] px-6 py-3.5 text-[14px] font-semibold text-white hover:bg-[#1e422f] disabled:opacity-60 transition-colors cursor-pointer"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>Submitting Enquiry...</span>
                          </>
                        ) : (
                          <>
                            <span>Submit Business Enquiry</span>
                            <ArrowRight className="w-4 h-4" />
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
