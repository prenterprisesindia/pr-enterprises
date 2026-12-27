import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ZoomIn,
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowRight,
  ExternalLink,
  Search,
  Plus,
  Minus,
  MessageSquare,
} from 'lucide-react';
import { galleryItems, faqs, siteConfig, businessLocations } from '../data/siteData';

type FaqCategory = 'All' | 'Products' | 'Orders & Packaging' | 'Export & Shipping';

const getFaqCategory = (question: string): Exclude<FaqCategory, 'All'> => {
  const q = question.toLowerCase();
  if (
    q.includes('product') ||
    q.includes('grape') ||
    q.includes('onion') ||
    q.includes('turmeric') ||
    q.includes('chilli')
  ) {
    return 'Products';
  }
  if (
    q.includes('minimum order') ||
    q.includes('packaging') ||
    q.includes('sample') ||
    q.includes('payment') ||
    q.includes('quotation')
  ) {
    return 'Orders & Packaging';
  }
  return 'Export & Shipping';
};

import { Link } from '../lib/router';

interface GalleryAndLocationsProps {
  onlySections?: Array<'gallery' | 'locations' | 'faq'>;
}

export const GalleryAndLocations: React.FC<GalleryAndLocationsProps> = ({ onlySections }) => {
  const show = (id: 'gallery' | 'locations' | 'faq') =>
    !onlySections || onlySections.includes(id);
  const [galleryFilter, setGalleryFilter] = useState('All');
  const [lightboxImage, setLightboxImage] = useState<(typeof galleryItems)[0] | null>(null);
  const [selectedLocationId, setSelectedLocationId] = useState<string>(businessLocations[0].id);
  const [faqSearch, setFaqSearch] = useState('');
  const [faqCategory, setFaqCategory] = useState<FaqCategory>('All');
  const [openFaqs, setOpenFaqs] = useState<number[]>([0]);

  const activeLocation =
    businessLocations.find((loc) => loc.id === selectedLocationId) ?? businessLocations[0];

  const galleryCategories = ['All', 'Fruits', 'Vegetables', 'Spices', 'Infrastructure', 'Logistics'];
  const faqCategories: FaqCategory[] = ['All', 'Products', 'Orders & Packaging', 'Export & Shipping'];

  const visibleGallery =
    galleryFilter === 'All'
      ? galleryItems
      : galleryItems.filter((item) => item.category === galleryFilter);

  const enrichedFaqs = useMemo(
    () =>
      faqs.map((item, idx) => ({
        ...item,
        index: idx,
        category: getFaqCategory(item.q),
      })),
    []
  );

  const filteredFaqs = useMemo(() => {
    const query = faqSearch.trim().toLowerCase();
    return enrichedFaqs.filter((item) => {
      const matchesCat = faqCategory === 'All' || item.category === faqCategory;
      const matchesQuery =
        !query || item.q.toLowerCase().includes(query) || item.a.toLowerCase().includes(query);
      return matchesCat && matchesQuery;
    });
  }, [enrichedFaqs, faqCategory, faqSearch]);

  const toggleFaq = (idx: number) => {
    setOpenFaqs((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]
    );
  };

  const allExpanded =
    filteredFaqs.length > 0 && filteredFaqs.every((f) => openFaqs.includes(f.index));

  const handleToggleAll = () => {
    if (allExpanded) {
      setOpenFaqs([]);
    } else {
      setOpenFaqs(filteredFaqs.map((f) => f.index));
    }
  };

  return (
    <>
      {/* SECTION 13 — Photo & Video Gallery (Pure White) */}
      {show('gallery') && (
      <section id="gallery" className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-[12.5px] font-semibold uppercase tracking-[0.16em] text-[#789B42] mb-3">
                Visual Archive
              </p>
              <h2 className="font-display text-[34px] sm:text-[42px] lg:text-[46px] font-bold leading-[1.12] text-[#18231A]">
                Inside Our Agricultural World.
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {galleryCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setGalleryFilter(cat)}
                  className={`px-3.5 py-1.5 rounded-md text-[13px] font-semibold transition-colors cursor-pointer ${
                    galleryFilter === cat
                      ? 'bg-[#31552C] text-[#F4F3E5]'
                      : 'bg-[#F4F3E5] text-[#18231A] hover:bg-[#E4EDCE]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[210px]">
            {visibleGallery.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxImage(item)}
                className={`group relative overflow-hidden rounded-xl border border-[#31552C]/10 bg-[#E4EDCE] cursor-pointer text-left ${
                  galleryFilter === 'All' ? item.span : ''
                }`}
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#18231A]/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                  <div className="flex items-center justify-between text-white">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.12em] text-[#E9A044] font-semibold">
                        {item.category}
                      </p>
                      <p className="font-display text-[15px] font-bold">{item.title}</p>
                    </div>
                    <ZoomIn className="w-5 h-5 text-[#E4EDCE]" />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* Fullscreen Lightbox */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-[#18231A]/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImage.title}
        >
          <button
            type="button"
            onClick={() => setLightboxImage(null)}
            className="absolute top-5 right-5 h-11 w-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
            aria-label="Close preview"
          >
            <X className="w-6 h-6" />
          </button>
          <div
            className="max-w-4xl w-full bg-[#18231A] rounded-xl overflow-hidden shadow-2xl border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightboxImage.image}
              alt={lightboxImage.alt}
              className="w-full max-h-[75vh] object-contain bg-black"
            />
            <div className="px-6 py-4 flex items-center justify-between text-[#F4F3E5]">
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#E9A044] font-semibold">
                  {lightboxImage.category}
                </p>
                <p className="font-display text-[17px] font-bold">{lightboxImage.title}</p>
              </div>
              <span className="text-[12.5px] text-[#E4EDCE]/70">PR Enterprises</span>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 14 — Business Locations (Light Agricultural Green — Interactive Multi-Hub Map) */}
      {show('locations') && (
      <section id="locations" className="bg-botanical-green py-20 lg:py-28">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-[640px]">
              <p className="text-[12.5px] font-semibold uppercase tracking-[0.16em] text-[#31552C] mb-3 flex items-center gap-2">
                <span className="h-[2px] w-6 bg-[#31552C]" />
                Regional Presence
              </p>
              <h2 className="font-display text-[34px] sm:text-[42px] font-bold leading-[1.12] text-[#18231A]">
                Maharashtra Regional Hubs.
              </h2>
              <p className="mt-3 text-[15.5px] leading-relaxed text-[#60695D]">
                Operating across key Maharashtra agricultural centers including Nashik, Sangli,
                Manmad, and additional regional locations.
              </p>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#F4F3E5] border border-[#31552C]/15 px-4 py-2 text-[12.5px] font-semibold text-[#31552C] shrink-0">
              <MapPin className="w-4 h-4 text-[#789B42]" />
              Nashik · Sangli · Manmad &amp; more
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Interactive Location Selector */}
            <div className="lg:col-span-5 flex flex-col gap-3.5">
              {businessLocations.map((loc) => {
                const isActive = loc.id === activeLocation.id;
                return (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => setSelectedLocationId(loc.id)}
                    className={`w-full text-left rounded-xl border p-5 transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#31552C] text-[#F4F3E5] border-[#31552C] shadow-lg'
                        : 'bg-[#F4F3E5] text-[#18231A] border-[#31552C]/12 hover:bg-white hover:border-[#789B42]/50'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span
                          className={`text-[11px] font-semibold uppercase tracking-[0.14em] ${
                            isActive ? 'text-[#E9A044]' : 'text-[#789B42]'
                          }`}
                        >
                          {loc.hubType}
                        </span>
                        <h3
                          className={`font-display text-[22px] font-bold mt-0.5 ${
                            isActive ? 'text-white' : 'text-[#18231A]'
                          }`}
                        >
                          {loc.city}
                        </h3>
                        <p
                          className={`text-[13.5px] mt-0.5 ${
                            isActive ? 'text-[#E4EDCE]/85' : 'text-[#60695D]'
                          }`}
                        >
                          {loc.state}
                        </p>
                      </div>
                      <span
                        className={`h-9 w-9 rounded-full flex items-center justify-center shrink-0 ${
                          isActive
                            ? 'bg-[#E9A044] text-[#18231A]'
                            : 'bg-[#E4EDCE] text-[#31552C]'
                        }`}
                      >
                        <MapPin className="w-4 h-4" />
                      </span>
                    </div>

                    <div
                      className={`mt-3.5 pt-3 border-t flex flex-wrap items-center justify-between gap-2 text-[12.5px] ${
                        isActive
                          ? 'border-[#E4EDCE]/15 text-[#E4EDCE]'
                          : 'border-[#31552C]/10 text-[#31552C]'
                      }`}
                    >
                      <span className="font-semibold">{loc.focus}</span>
                      <span className={isActive ? 'text-[#E9A044] font-semibold' : 'text-[#60695D]'}>
                        {isActive ? 'Viewing on Map' : 'View Map →'}
                      </span>
                    </div>
                  </button>
                );
              })}

              {/* Additional Locations & Contact Note */}
              <div className="rounded-xl bg-[#F4F3E5]/80 border border-dashed border-[#31552C]/25 p-5 space-y-2.5 text-[13.5px] text-[#60695D]">
                <p className="font-display font-bold text-[#18231A] text-[14.5px]">
                  + Additional Regional Locations
                </p>
                <p>
                  We also coordinate sourcing and commercial operations from additional locations
                  across Maharashtra and India. Exact street addresses are shared directly upon
                  enquiry.
                </p>
                {(siteConfig.phone || siteConfig.email || siteConfig.businessHours) && (
                  <div className="pt-2 flex flex-wrap gap-4 text-[12.5px] text-[#31552C] font-medium">
                    {siteConfig.phone && (
                      <span className="inline-flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-[#789B42]" />
                        {siteConfig.phone}
                      </span>
                    )}
                    {siteConfig.email && (
                      <span className="inline-flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-[#789B42]" />
                        {siteConfig.email}
                      </span>
                    )}
                    {siteConfig.businessHours && (
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#789B42]" />
                        {siteConfig.businessHours}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Right Interactive Google Maps Embed */}
            <div className="lg:col-span-7 flex flex-col">
              <div className="flex-1 min-h-[420px] rounded-xl overflow-hidden border border-[#31552C]/15 bg-white shadow-md flex flex-col">
                <iframe
                  key={activeLocation.id}
                  title={`Map of ${activeLocation.city}, ${activeLocation.state}`}
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(
                    activeLocation.mapQuery
                  )}&t=&z=11&ie=UTF8&iwloc=&output=embed`}
                  className="w-full flex-1 min-h-[340px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="bg-[#F4F3E5] border-t border-[#31552C]/12 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <p className="font-display font-bold text-[15.5px] text-[#18231A]">
                      {activeLocation.city}, {activeLocation.state}
                    </p>
                    <p className="text-[12.5px] text-[#60695D]">{activeLocation.addressNote}</p>
                  </div>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      activeLocation.mapQuery
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-[#31552C] px-4 py-2 text-[13px] font-semibold text-[#F4F3E5] hover:bg-[#213b1e] transition-colors shrink-0"
                  >
                    Open in Google Maps
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      )}

      {/* SECTION 15 — Frequently Asked Questions (Natural Cream — Interactive Search & Filter) */}
      {show('faq') && (
      <section id="faq" className="bg-botanical-cream py-20 lg:py-28">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Sticky Left Panel */}
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <p className="text-[12.5px] font-semibold uppercase tracking-[0.16em] text-[#789B42] mb-3 flex items-center gap-2">
                <span className="h-[2px] w-6 bg-[#789B42]" />
                Buyer Guidance
              </p>
              <h2 className="font-display text-[34px] sm:text-[42px] font-bold leading-[1.12] text-[#18231A]">
                Everything You Need to Know.
              </h2>
              <p className="mt-4 text-[15.5px] leading-relaxed text-[#60695D]">
                Search or filter questions about our 5 core agricultural products, packaging,
                quotations, and export coordination.
              </p>

              {/* Help Card */}
              <div className="mt-7 rounded-xl bg-[#31552C] text-[#F4F3E5] p-6 shadow-md">
                <div className="flex items-center gap-3 mb-3">
                  <span className="h-10 w-10 rounded-lg bg-[#E4EDCE]/15 text-[#E9A044] flex items-center justify-center shrink-0">
                    <MessageSquare className="w-5 h-5" />
                  </span>
                  <h3 className="font-display text-[17px] font-bold text-white">
                    Need a Specific Answer?
                  </h3>
                </div>
                <p className="text-[13.5px] leading-relaxed text-[#E4EDCE]/85">
                  Share your product requirement, destination port, or packaging preference directly
                  with our export desk.
                </p>
                <Link
                  to="/quote"
                  className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#E9A044] px-5 py-3 text-[14px] font-semibold text-[#18231A] hover:bg-[#dfa042] transition-colors"
                >
                  Contact Our Team
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Right Interactive FAQ Explorer */}
            <div className="lg:col-span-8">
              {/* Search & Controls Bar */}
              <div className="rounded-xl bg-white border border-[#31552C]/12 p-4 sm:p-5 shadow-sm mb-6">
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-[#789B42] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="search"
                      value={faqSearch}
                      onChange={(e) => setFaqSearch(e.target.value)}
                      placeholder="Search questions (e.g., grapes, packaging, turmeric, MOQ)..."
                      aria-label="Search frequently asked questions"
                      className="w-full rounded-lg border border-[#31552C]/15 bg-[#F4F3E5]/45 pl-10 pr-9 py-2.5 text-[14px] text-[#18231A] placeholder:text-[#60695D]/80 focus:border-[#789B42] focus:bg-white transition-colors"
                    />
                    {faqSearch && (
                      <button
                        type="button"
                        onClick={() => setFaqSearch('')}
                        aria-label="Clear search"
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#60695D] hover:text-[#18231A] cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={handleToggleAll}
                    className="shrink-0 px-4 py-2.5 rounded-lg border border-[#31552C]/18 bg-[#F4F3E5] hover:bg-[#E4EDCE] text-[13px] font-semibold text-[#31552C] transition-colors cursor-pointer"
                  >
                    {allExpanded ? 'Collapse All' : 'Expand All'}
                  </button>
                </div>

                {/* Category Filter Pills */}
                <div className="mt-3.5 flex flex-wrap items-center gap-2">
                  {faqCategories.map((cat) => {
                    const count =
                      cat === 'All'
                        ? enrichedFaqs.length
                        : enrichedFaqs.filter((f) => f.category === cat).length;
                    const active = faqCategory === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setFaqCategory(cat)}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[12.5px] font-semibold transition-all cursor-pointer ${
                          active
                            ? 'bg-[#31552C] text-[#F4F3E5] shadow-sm'
                            : 'bg-[#F4F3E5] text-[#18231A] hover:bg-[#E4EDCE]'
                        }`}
                      >
                        <span>{cat}</span>
                        <span
                          className={`text-[11px] px-1.5 py-0.2 rounded-full ${
                            active ? 'bg-[#E9A044] text-[#18231A]' : 'bg-white/80 text-[#60695D]'
                          }`}
                        >
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Animated Accordion List */}
              {filteredFaqs.length > 0 ? (
                <div className="space-y-3">
                  {filteredFaqs.map((faq, listIdx) => {
                    const isOpen = openFaqs.includes(faq.index);
                    return (
                      <div
                        key={faq.q}
                        className={`rounded-xl border transition-all duration-250 overflow-hidden ${
                          isOpen
                            ? 'bg-white border-[#789B42]/55 shadow-md shadow-[#18231A]/5'
                            : 'bg-white/80 border-[#31552C]/12 hover:bg-white hover:border-[#31552C]/25'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => toggleFaq(faq.index)}
                          aria-expanded={isOpen}
                          className="w-full px-5 sm:px-6 py-4.5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                        >
                          <div className="flex items-start sm:items-center gap-3.5">
                            <span
                              className={`shrink-0 font-display text-[12px] font-bold h-7 w-7 rounded-md flex items-center justify-center transition-colors ${
                                isOpen
                                  ? 'bg-[#31552C] text-[#F4F3E5]'
                                  : 'bg-[#E4EDCE] text-[#31552C] group-hover:bg-[#31552C]/15'
                              }`}
                            >
                              {String(listIdx + 1).padStart(2, '0')}
                            </span>
                            <div>
                              <span className="font-display text-[16.5px] font-semibold text-[#18231A] group-hover:text-[#31552C] transition-colors block">
                                {faq.q}
                              </span>
                              <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#789B42] mt-0.5 inline-block">
                                {faq.category}
                              </span>
                            </div>
                          </div>

                          <span
                            className={`shrink-0 h-8 w-8 rounded-full flex items-center justify-center transition-colors ${
                              isOpen
                                ? 'bg-[#E9A044]/20 text-[#31552C]'
                                : 'bg-[#F4F3E5] text-[#31552C] group-hover:bg-[#E4EDCE]'
                            }`}
                          >
                            {isOpen ? (
                              <Minus className="w-4 h-4" />
                            ) : (
                              <Plus className="w-4 h-4" />
                            )}
                          </span>
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                              className="overflow-hidden"
                            >
                              <div className="px-5 sm:px-6 pb-5 pl-[56px] sm:pl-[68px] text-[15px] leading-relaxed text-[#60695D] border-t border-[#31552C]/8 pt-3.5">
                                {faq.a}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="rounded-xl bg-white border border-dashed border-[#31552C]/30 p-10 text-center">
                  <p className="font-display text-[18px] font-bold text-[#18231A]">
                    No matching questions found
                  </p>
                  <p className="mt-2 text-[14.5px] text-[#60695D]">
                    Try a different keyword or reset the category filter.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setFaqSearch('');
                      setFaqCategory('All');
                    }}
                    className="mt-5 inline-flex items-center gap-2 rounded-md bg-[#31552C] px-5 py-2.5 text-[13.5px] font-semibold text-[#F4F3E5] hover:bg-[#213b1e] transition-colors cursor-pointer"
                  >
                    Reset Filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
      )}
    </>
  );
};
