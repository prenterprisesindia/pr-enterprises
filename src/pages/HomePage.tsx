import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { CategoryStrip } from '../components/CategoryStrip';
import { Link } from '../lib/router';
import { images } from '../data/siteData';

const fiveProducts = [
  { id: 'grapes', name: 'Grapes', image: images.grapes, alt: 'Fresh green seedless grapes' },
  { id: 'pomegranates', name: 'Pomegranates', image: images.pomegranate, alt: 'Fresh ruby-red pomegranates' },
  { id: 'onions', name: 'Red Onions', image: images.onions, alt: 'Fresh deep-red Indian onions' },
  { id: 'turmeric', name: 'Turmeric', image: images.turmeric, alt: 'Fresh golden Indian turmeric rhizomes' },
  { id: 'chillies', name: 'Green Chillies', image: images.chillies, alt: 'Fresh glossy Indian green chillies' },
];

const processSteps = [
  {
    id: 'enquiry',
    label: 'Enquiry',
    icon: (
      <svg viewBox="0 0 40 40" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="7" y="6" width="21" height="28" rx="2.5" />
        <path d="M12 13H23M12 19H23M12 25H18" />
        <path d="M23 26L32 17L35 20L26 29L22 30L23 26Z" fill="#E1EFC8" />
      </svg>
    ),
  },
  {
    id: 'sourcing',
    label: 'Sourcing',
    icon: (
      <svg viewBox="0 0 40 40" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M7 27C10 24 14 23 18 25L27 25C29 25 31 23.5 32 22L24 22" />
        <path d="M7 27L11 32H25C28 32 32 28 34 24" />
        <path d="M20 20V11" />
        <path d="M20 15C16 15 13 12 13 8C17 8 20 11 20 15Z" fill="#E1EFC8" />
        <path d="M20 13C24 13 27 10 27 6C23 6 20 9 20 13Z" fill="#E1EFC8" />
      </svg>
    ),
  },
  {
    id: 'quality',
    label: 'Quality',
    icon: (
      <svg viewBox="0 0 40 40" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="20" cy="17" r="9" />
        <path d="M16 17L19 20L24.5 14" />
        <path d="M15 25L13 34L20 30.5L27 34L25 25" />
      </svg>
    ),
  },
  {
    id: 'packaging',
    label: 'Packaging',
    icon: (
      <svg viewBox="0 0 40 40" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20 6L33 12.5V27.5L20 34L7 27.5V12.5L20 6Z" />
        <path d="M7 12.5L20 19L33 12.5M20 19V34" />
        <path d="M13.5 9.2L26.5 15.8" />
      </svg>
    ),
  },
  {
    id: 'dispatch',
    label: 'Dispatch',
    icon: (
      <svg viewBox="0 0 40 40" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="4" y="12" width="20" height="15" rx="1.5" />
        <path d="M24 16H31L36 22V27H24V16Z" />
        <circle cx="11" cy="28" r="3" fill="#E1EFC8" />
        <circle cx="29.5" cy="28" r="3" fill="#E1EFC8" />
        <path d="M9 17H19M9 21H16" />
      </svg>
    ),
  },
];

const homeFaqs = [
  {
    q: 'What products does PR Enterprises export?',
    a: 'PR Enterprises focuses on five core agricultural products from India: Grapes, Pomegranates, Red Onions, Turmeric, and Green Chillies.',
  },
  {
    q: 'How do you ensure product quality for export?',
    a: 'Every lot undergoes careful sorting, visual grading, and specification verification prior to export-oriented packaging and dispatch.',
  },
  {
    q: 'Which countries do you export to?',
    a: 'We welcome commercial B2B export enquiries from international importers worldwide as well as domestic bulk buyers. Market-specific documentation is confirmed per enquiry.',
  },
  {
    q: 'What is the typical order process?',
    a: 'Share your product requirement, quantity, and destination → sourcing & grading → packaging alignment → export documentation → shipment coordination.',
  },
  {
    q: 'Can you provide customized packaging?',
    a: 'Yes, product-specific and buyer-customized packaging requirements can be discussed directly during the quotation stage based on order volume and transit needs.',
  },
];

export const HomePage: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [form, setForm] = useState({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sentPreview, setSentPreview] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSentPreview(false);

    if (!form.fullName.trim() || !form.companyName.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please fill in all required fields marked with *.');
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSentPreview(true);
    }, 400);
  };

  return (
    <>
      {/* 1. Light-Green Split-Layout Hero (Exact Mockup Match) */}
      <section className="relative w-full overflow-hidden bg-[#E1EFC8]">
        <div className="relative min-h-[440px] sm:min-h-[490px] lg:min-h-[530px] flex items-center">
          {/* Right Bright Vineyard Photograph */}
          <div className="absolute inset-0 lg:left-[34%]">
            <img
              src={images.heroVineyard}
              alt="Bright sunlit Indian grape vineyard with fresh green grape harvest crates"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-[#E1EFC8]/85 lg:hidden" />
          </div>

          {/* Left Curved Light-Green Sweep Panel (Desktop) */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-y-0 left-0 w-[48%] bg-[#E1EFC8] pointer-events-none"
            style={{
              borderTopRightRadius: '55% 100%',
              borderBottomRightRadius: '45% 100%',
            }}
          />

          {/* Subtle Leaf Sprig Decoration Bottom-Left */}
          <svg
            viewBox="0 0 120 80"
            className="hidden sm:block absolute bottom-2 left-2 w-24 h-16 text-[#789B42]/45 pointer-events-none"
            fill="none"
            aria-hidden="true"
          >
            <path d="M2 78C26 54 50 38 92 22" stroke="currentColor" strokeWidth="2" />
            <path d="M22 62C12 46 20 32 34 32C38 46 32 58 22 62Z" fill="#A9CF70" fillOpacity="0.55" stroke="currentColor" strokeWidth="1.2" />
            <path d="M44 48C38 30 50 18 66 20C68 34 58 46 44 48Z" fill="#A9CF70" fillOpacity="0.5" stroke="currentColor" strokeWidth="1.2" />
            <path d="M36 60C54 58 68 64 72 74C56 76 42 70 36 60Z" fill="#A9CF70" fillOpacity="0.45" stroke="currentColor" strokeWidth="1.2" />
          </svg>

          {/* Foreground Hero Copy */}
          <div className="relative z-10 mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8 py-16">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-[460px]"
            >
              <h1 className="font-display font-bold text-[#172716] text-[40px] sm:text-[50px] lg:text-[54px] leading-[1.08] tracking-[-0.02em]">
                Indian Agriculture.
                <br />
                Global Trade.
              </h1>

              <div className="mt-4 h-[2px] w-14 bg-[#C9973E]" />

              <p className="mt-4 text-[16.5px] sm:text-[18px] leading-[1.55] text-[#2F3F2D] font-medium max-w-[380px]">
                Fruits, vegetables and spices for commercial buyers.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/quote"
                  className="inline-flex items-center gap-2 rounded-md bg-[#1E3F1C] px-6 py-3 text-[14px] font-semibold text-white hover:bg-[#152e14] transition-colors shadow-sm"
                >
                  Request a Quote
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 rounded-md border border-[#1E3F1C]/65 bg-white/55 backdrop-blur-xs px-6 py-3 text-[14px] font-semibold text-[#172716] hover:bg-white transition-colors"
                >
                  Explore Products
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. 5-Item Category Navigation Strip */}
      <CategoryStrip />

      {/* 3. Our Products — 5-Card Horizontal Row (Exact Mockup Match) */}
      <section className="bg-[#F7F6ED] py-14 lg:py-18">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 mb-7">
            <div className="flex items-center gap-4">
              <h2 className="font-display text-[28px] sm:text-[32px] font-bold text-[#172716]">
                Our Products
              </h2>
              <span className="h-[2px] w-12 bg-[#C9973E] hidden sm:inline-block" />
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#1E3F1C] hover:text-[#5F8C32] transition-colors"
            >
              View All Products
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {fiveProducts.map((product) => (
              <Link
                key={product.id}
                to={`/products/${product.id}`}
                className="group rounded-xl overflow-hidden bg-white border border-[#1E3F1C]/10 hover:border-[#5F8C32]/50 shadow-xs hover:shadow-md transition-all duration-250 flex flex-col"
              >
                <div className="aspect-square overflow-hidden bg-[#CDE0AA]">
                  <img
                    src={product.image}
                    alt={product.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="px-4 py-3 bg-white flex items-center justify-between gap-2 border-t border-[#1E3F1C]/8">
                  <span className="font-display text-[15.5px] font-bold text-[#172716]">
                    {product.name}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#1E3F1C] transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Built for Global Trade (Light Agricultural Green Split) */}
      <section className="relative bg-[#E1EFC8] py-14 lg:py-18 overflow-hidden">
        {/* Subtle Leaf Watermark Bottom-Right */}
        <svg
          viewBox="0 0 140 100"
          className="hidden sm:block absolute bottom-0 right-0 w-32 h-24 text-[#5F8C32]/30 pointer-events-none"
          fill="none"
          aria-hidden="true"
        >
          <path d="M138 98C110 68 74 44 26 30" stroke="currentColor" strokeWidth="2" />
          <path d="M108 72C108 50 120 34 134 32C132 50 122 66 108 72Z" fill="#9BC660" fillOpacity="0.45" />
          <path d="M84 58C76 36 86 20 102 18C104 34 96 50 84 58Z" fill="#9BC660" fillOpacity="0.4" />
          <path d="M58 44C46 28 52 14 66 14C70 28 66 38 58 44Z" fill="#9BC660" fillOpacity="0.35" />
        </svg>

        <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-xl shadow-md border border-[#1E3F1C]/10 bg-white">
                <img
                  src={images.aboutFarm}
                  alt="Agricultural sorting and quality team preparing fresh green grapes"
                  className="w-full h-[270px] sm:h-[310px] object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 lg:border-l-2 lg:border-[#C9973E] lg:pl-8">
              <h2 className="font-display text-[32px] sm:text-[38px] font-bold text-[#172716] leading-tight">
                Built for Global Trade
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.7] text-[#334431] max-w-[520px]">
                PR Enterprises is an Indian exporter of high-quality agricultural produce,
                including fresh fruits, vegetables and spices. We work closely with growers,
                maintain disciplined quality practices and deliver export-ready produce to global
                and domestic bulk buyers.
              </p>
              <Link
                to="/about"
                className="mt-6 inline-flex items-center gap-2 rounded-md border border-[#1E3F1C]/65 bg-white/60 px-5 py-2.5 text-[14px] font-semibold text-[#172716] hover:bg-[#1E3F1C] hover:text-white transition-colors"
              >
                Know More About Us
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Infrastructure — Processing & Packaging (Cream Split) */}
      <section className="bg-[#F7F6ED] py-14 lg:py-18">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className="flex items-center gap-3 mb-2.5">
                <span className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#4B5A49]">
                  Infrastructure
                </span>
                <span className="h-[2px] w-10 bg-[#C9973E]" />
              </div>
              <h2 className="font-display text-[32px] sm:text-[38px] font-bold text-[#172716] leading-tight">
                Processing &amp; Packaging
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.7] text-[#4B5A49]">
                Well-organized facilities for cleaning, grading, sorting and export packaging of
                fresh produce, helping us meet international buyer requirements.
              </p>
              <Link
                to="/infrastructure"
                className="mt-6 inline-flex items-center gap-2 rounded-md border border-[#1E3F1C]/65 bg-white px-5 py-2.5 text-[14px] font-semibold text-[#172716] hover:bg-[#1E3F1C] hover:text-white transition-colors"
              >
                Our Infrastructure
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2">
              <div className="overflow-hidden rounded-xl shadow-md border border-[#1E3F1C]/10 bg-white">
                <img
                  src={images.warehousePallets}
                  alt="Modern agricultural export processing and packaging facility"
                  className="w-full h-[270px] sm:h-[310px] object-cover"
                />
              </div>
              <p className="mt-2 text-[11.5px] text-[#4B5A49]/80 text-right">
                Representative illustration — replace with verified company facility photos when available.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Our Export Process — 5-Step Horizontal Illustrated Rail */}
      <section className="bg-[#E1EFC8] py-11 lg:py-14 border-y border-[#1E3F1C]/8">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-10">
            <div className="lg:w-[220px] shrink-0 lg:border-r-2 lg:border-[#C9973E] lg:pr-8">
              <h2 className="font-display text-[26px] sm:text-[28px] font-bold text-[#172716] leading-tight">
                Our
                <br />
                Export Process
              </h2>
            </div>

            <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 items-center">
              {processSteps.map((step, idx) => (
                <div key={step.id} className="flex items-center justify-between gap-2">
                  <Link
                    to="/export-solutions"
                    className="group flex flex-col items-center text-center flex-1 py-2"
                  >
                    <span className="text-[#1E3F1C] transition-transform duration-200 group-hover:-translate-y-0.5 mb-2">
                      {step.icon}
                    </span>
                    <span className="text-[14px] font-semibold text-[#172716] group-hover:text-[#1E3F1C]">
                      {step.label}
                    </span>
                  </Link>
                  {idx < processSteps.length - 1 && (
                    <ChevronRight className="hidden lg:block w-4 h-4 text-[#1E3F1C]/55 shrink-0" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Our Locations — India Map Highlighting Maharashtra over Bright Farmland Fade */}
      <section className="relative py-14 lg:py-18 overflow-hidden bg-[#F7F6ED]">
        <img
          src={images.bannerFarmland}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#F7F6ED] via-[#F7F6ED]/70 to-transparent" />

        <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Stylized India SVG with Maharashtra Highlighted */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-[220px] sm:w-[250px]">
                <svg viewBox="0 0 260 290" className="w-full h-auto drop-shadow-sm" fill="none" aria-label="Map of India highlighting Maharashtra">
                  {/* Stylized India Silhouette */}
                  <path
                    d="M112 18 L128 24 L136 42 L152 50 L166 70 L182 78 L206 72 L222 86 L212 104 L194 114 L182 140 L162 162 L148 188 L138 228 L126 266 L112 246 L98 206 L82 174 L68 142 L48 124 L40 102 L58 88 L82 82 L94 56 L98 32 Z"
                    fill="#EBF2D8"
                    stroke="#1E3F1C"
                    strokeWidth="1.4"
                    strokeLinejoin="round"
                  />
                  {/* Highlighted Maharashtra Region */}
                  <path
                    d="M72 142 L98 134 L128 136 L142 150 L134 168 L112 176 L86 172 L70 156 Z"
                    fill="#B7D77A"
                    stroke="#1E3F1C"
                    strokeWidth="1.4"
                    strokeLinejoin="round"
                  />
                  <text
                    x="128"
                    y="108"
                    textAnchor="middle"
                    fill="#1E3F1C"
                    fontSize="12"
                    fontFamily="Inter, sans-serif"
                    fontWeight="700"
                    letterSpacing="0.1em"
                  >
                    INDIA
                  </text>
                  <text
                    x="106"
                    y="158"
                    textAnchor="middle"
                    fill="#172716"
                    fontSize="7.5"
                    fontFamily="Inter, sans-serif"
                    fontWeight="700"
                    letterSpacing="0.04em"
                  >
                    MAHARASHTRA
                  </text>
                </svg>
              </div>
            </div>

            {/* Location Copy */}
            <div className="lg:col-span-7 lg:border-l-2 lg:border-[#C9973E] lg:pl-10">
              <h2 className="font-display text-[32px] sm:text-[38px] font-bold text-[#172716] leading-tight">
                Our Locations
              </h2>
              <p className="mt-3 text-[16px] leading-relaxed text-[#334431] max-w-[480px]">
                Based in Maharashtra, India with strong sourcing networks across key growing
                regions — including <strong>Nashik, Sangli, Manmad</strong> and additional hubs.
              </p>
              <Link
                to="/locations"
                className="mt-6 inline-flex items-center gap-2 rounded-md border border-[#1E3F1C]/70 bg-white/85 px-5 py-2.5 text-[14px] font-semibold text-[#172716] hover:bg-[#1E3F1C] hover:text-white transition-colors"
              >
                Contact our export team
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Side-by-Side FAQ + Business Enquiry Form (Exact Mockup Match) */}
      <section className="bg-[#F7F6ED] py-14 lg:py-18 border-t border-[#1E3F1C]/8">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left: Frequently Asked Questions */}
            <div className="lg:col-span-6">
              <div className="flex items-center gap-4 mb-5">
                <h2 className="font-display text-[26px] sm:text-[30px] font-bold text-[#172716]">
                  Frequently Asked Questions
                </h2>
                <span className="h-[2px] w-10 bg-[#C9973E] hidden sm:inline-block" />
              </div>

              <div className="space-y-2.5">
                {homeFaqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={faq.q}
                      className="rounded-md bg-white border border-[#1E3F1C]/15 overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left cursor-pointer hover:bg-[#FBF9F2] transition-colors"
                      >
                        <span className="text-[14px] font-semibold text-[#172716]">
                          {faq.q}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#1E3F1C] shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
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
                            <div className="px-4 pb-3.5 pt-1 text-[13.5px] leading-relaxed text-[#4B5A49] border-t border-[#1E3F1C]/8">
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
                className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#1E3F1C] hover:text-[#5F8C32]"
              >
                View all FAQs
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Right: Soft Light-Green Business Enquiry Card */}
            <div className="lg:col-span-6">
              <div className="rounded-xl bg-[#E1EFC8] border border-[#1E3F1C]/10 p-6 sm:p-7">
                <div className="flex items-center gap-3 mb-1.5">
                  <h2 className="font-display text-[26px] sm:text-[30px] font-bold text-[#172716]">
                    Business Enquiry
                  </h2>
                  <span className="h-[2px] w-10 bg-[#C9973E]" />
                </div>
                <p className="text-[13.5px] text-[#334431] mb-5">
                  Share your requirements and our export team will get in touch with you soon.
                </p>

                {error && (
                  <div className="mb-4 flex items-center gap-2 rounded-md bg-red-50 border border-red-200 px-3.5 py-2.5 text-[13px] text-red-800">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                {sentPreview ? (
                  <div className="rounded-lg bg-white border border-[#5F8C32]/35 p-5 text-[14px] text-[#172716]">
                    <div className="flex items-center gap-2 font-bold text-[#1E3F1C] mb-1">
                      <CheckCircle2 className="w-5 h-5 text-[#5F8C32]" />
                      Enquiry Validated (Frontend Preview)
                    </div>
                    <p className="text-[#4B5A49] text-[13.5px] leading-relaxed">
                      Thank you, <strong>{form.fullName}</strong> ({form.companyName}). Live email &amp;
                      database delivery will be connected with the backend in the next step.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSentPreview(false);
                        setForm({ fullName: '', companyName: '', email: '', phone: '', message: '' });
                      }}
                      className="mt-4 rounded-md bg-[#1E3F1C] px-4 py-2 text-[13px] font-semibold text-white cursor-pointer"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-3" noValidate>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        name="fullName"
                        type="text"
                        value={form.fullName}
                        onChange={handleChange}
                        placeholder="Full Name *"
                        aria-label="Full Name"
                        className="w-full rounded-md bg-white border border-[#1E3F1C]/12 px-3.5 py-2.5 text-[13.5px] text-[#172716] placeholder:text-[#4B5A49]/75 focus:border-[#5F8C32]"
                      />
                      <input
                        name="companyName"
                        type="text"
                        value={form.companyName}
                        onChange={handleChange}
                        placeholder="Company Name *"
                        aria-label="Company Name"
                        className="w-full rounded-md bg-white border border-[#1E3F1C]/12 px-3.5 py-2.5 text-[13.5px] text-[#172716] placeholder:text-[#4B5A49]/75 focus:border-[#5F8C32]"
                      />
                      <input
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="Email Address *"
                        aria-label="Email Address"
                        className="w-full rounded-md bg-white border border-[#1E3F1C]/12 px-3.5 py-2.5 text-[13.5px] text-[#172716] placeholder:text-[#4B5A49]/75 focus:border-[#5F8C32]"
                      />
                      <input
                        name="phone"
                        type="tel"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="Phone / WhatsApp *"
                        aria-label="Phone or WhatsApp"
                        className="w-full rounded-md bg-white border border-[#1E3F1C]/12 px-3.5 py-2.5 text-[13.5px] text-[#172716] placeholder:text-[#4B5A49]/75 focus:border-[#5F8C32]"
                      />
                    </div>
                    <textarea
                      name="message"
                      rows={3}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Your Requirement / Message *"
                      aria-label="Your Requirement or Message"
                      className="w-full rounded-md bg-white border border-[#1E3F1C]/12 px-3.5 py-2.5 text-[13.5px] text-[#172716] placeholder:text-[#4B5A49]/75 focus:border-[#5F8C32]"
                    />
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center gap-2 rounded-md bg-[#1E3F1C] px-6 py-2.5 text-[13.5px] font-semibold text-white hover:bg-[#152e14] transition-colors disabled:opacity-70 cursor-pointer"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Enquiry
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
