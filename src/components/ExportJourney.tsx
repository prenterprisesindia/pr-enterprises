import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { workflowStages, images } from '../data/siteData';
import { WorkflowIcon } from './AgriculturalIcons';
import { Link } from '../lib/router';

const stageDetails: Record<
  string,
  { image: string; highlights: string[] }
> = {
  requirement: {
    image:
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1400&q=85',
    highlights: [
      'Confirm exact product from our 5 core items',
      'Align grade, variety & packaging format',
      'Review target volume & destination port',
    ],
  },
  sourcing: {
    image: images.vineyardClassic,
    highlights: [
      'Direct coordination across Nashik, Sangli & Manmad',
      'Harvest-aligned selection for peak freshness',
      'Reliable agricultural origin traceability',
    ],
  },
  inspection: {
    image: images.grapes,
    highlights: [
      'Visual grading & sizing verification',
      'Quality review prior to packing stage',
      'Consistent alignment with buyer standards',
    ],
  },
  packaging: {
    image: images.warehousePallets,
    highlights: [
      'Export-appropriate cartons & bulk sacks',
      'Custom buyer-specified packing on request',
      'Organized palletization for safe transit',
    ],
  },
  documentation: {
    image:
      'https://images.unsplash.com/photo-1521791055366-0d553872125f?auto=format&fit=crop&w=1400&q=85',
    highlights: [
      'Commercial invoice & packing documentation',
      'Phytosanitary coordination per shipment',
      'Smooth clearance readiness support',
    ],
  },
  shipment: {
    image:
      'https://images.pexels.com/photos/262353/pexels-photo-262353.jpeg?auto=compress&cs=tinysrgb&w=1400',
    highlights: [
      'Structured dispatch from India hubs',
      'Freight & port handover coordination',
      'Transparent communication till dispatch',
    ],
  },
};

export const ExportJourney: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const stage = workflowStages[activeIndex];
  const detail = stageDetails[stage.id] ?? stageDetails.requirement;

  const prev = () =>
    setActiveIndex((i) => (i - 1 + workflowStages.length) % workflowStages.length);
  const next = () =>
    setActiveIndex((i) => (i + 1) % workflowStages.length);

  return (
    <section
      className="relative bg-[#213b1e] text-[#F4F3E5] py-22 lg:py-28 overflow-hidden"
      style={{
        backgroundImage:
          'radial-gradient(rgba(233, 160, 68, 0.08) 1px, transparent 1px)',
        backgroundSize: '28px 28px',
      }}
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-[680px]">
            <p className="text-[12.5px] font-semibold uppercase tracking-[0.18em] text-[#E9A044] mb-3 flex items-center gap-2.5">
              <span className="h-[2px] w-7 bg-[#E9A044]" />
              Interactive Export Journey
            </p>
            <h2 className="font-display text-[34px] sm:text-[44px] lg:text-[48px] font-bold leading-[1.1] text-white">
              From Indian Origins to Your Destination.
            </h2>
            <p className="mt-3 text-[16px] text-[#E4EDCE]/82 leading-relaxed">
              Click any step below to explore how PR Enterprises handles your commercial order
              from initial requirement through dispatch.
            </p>
          </div>
          <Link
            to="/export-solutions"
            className="inline-flex items-center gap-2 rounded-md border border-[#E4EDCE]/35 px-5 py-3 text-[14px] font-semibold text-[#E4EDCE] hover:bg-[#E4EDCE] hover:text-[#18231A] transition-colors shrink-0"
          >
            Full Export Details
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Connected Interactive Step Timeline Bar */}
        <div className="relative mb-8">
          <div className="hidden lg:block absolute top-[26px] left-10 right-10 h-[2px] bg-[#E4EDCE]/18">
            <motion.div
              className="h-full bg-[#E9A044]"
              animate={{ width: `${(activeIndex / (workflowStages.length - 1)) * 100}%` }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 relative z-10">
            {workflowStages.map((s, idx) => {
              const isActive = idx === activeIndex;
              const isPast = idx < activeIndex;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="group flex flex-col items-center text-center cursor-pointer focus:outline-none"
                >
                  <span
                    className={`h-[52px] w-[52px] rounded-full flex items-center justify-center font-display font-bold text-[15px] transition-all duration-300 border-2 ${
                      isActive
                        ? 'bg-[#E9A044] text-[#18231A] border-[#F4F3E5] scale-110 shadow-lg shadow-[#E9A044]/30'
                        : isPast
                          ? 'bg-[#789B42] text-white border-[#789B42]'
                          : 'bg-[#18231A] text-[#E4EDCE]/80 border-[#E4EDCE]/25 group-hover:border-[#E9A044]/70'
                    }`}
                  >
                    {s.step}
                  </span>
                  <span
                    className={`mt-2.5 text-[12.5px] font-semibold leading-tight transition-colors ${
                      isActive ? 'text-[#E9A044]' : 'text-[#E4EDCE]/75 group-hover:text-white'
                    }`}
                  >
                    {s.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Luxury Active Stage Spotlight Card */}
        <div className="rounded-2xl bg-[#F4F3E5] text-[#18231A] overflow-hidden shadow-2xl border border-[#E4EDCE]/20">
          <AnimatePresence mode="wait">
            <motion.div
              key={stage.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 items-stretch"
            >
              {/* Left Photographic Context */}
              <div className="lg:col-span-5 relative min-h-[260px] sm:min-h-[340px] bg-[#18231A] overflow-hidden">
                <img
                  src={detail.image}
                  alt={stage.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#18231A]/85 via-[#18231A]/25 to-transparent" />
                <span className="font-display font-extrabold text-[84px] sm:text-[108px] leading-none text-[#F4F3E5]/25 absolute bottom-3 left-5 select-none">
                  {stage.step}
                </span>
                <span className="absolute top-5 left-5 inline-flex items-center gap-2 rounded-full bg-[#31552C]/90 backdrop-blur-sm text-[#E4EDCE] px-3.5 py-1.5 text-[11.5px] font-semibold uppercase tracking-[0.14em]">
                  Stage {stage.step} of 06
                </span>
              </div>

              {/* Right Detailed Narrative */}
              <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-4 mb-5">
                    <span className="h-14 w-14 rounded-xl bg-[#E4EDCE] border border-[#31552C]/15 text-[#31552C] flex items-center justify-center shrink-0">
                      <WorkflowIcon id={stage.id} className="w-8 h-8" />
                    </span>
                    <div>
                      <p className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#789B42]">
                        Export Milestone {stage.step}
                      </p>
                      <h3 className="font-display text-[26px] sm:text-[32px] font-bold text-[#18231A] leading-tight">
                        {stage.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-[16px] sm:text-[17px] leading-relaxed text-[#60695D]">
                    {stage.description}
                  </p>

                  <div className="mt-6 space-y-2.5 border-t border-[#31552C]/12 pt-5">
                    {detail.highlights.map((item) => (
                      <div key={item} className="flex items-start gap-2.5 text-[14.5px] text-[#18231A] font-medium">
                        <CheckCircle2 className="w-4.5 h-4.5 text-[#789B42] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-5 border-t border-[#31552C]/12 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={prev}
                      aria-label="Previous export step"
                      className="h-10 w-10 rounded-full border border-[#31552C]/25 bg-white hover:bg-[#31552C] hover:text-[#F4F3E5] text-[#31552C] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={next}
                      aria-label="Next export step"
                      className="h-10 w-10 rounded-full border border-[#31552C]/25 bg-white hover:bg-[#31552C] hover:text-[#F4F3E5] text-[#31552C] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  <Link
                    to="/quote"
                    className="inline-flex items-center gap-2 rounded-md bg-[#31552C] px-6 py-3 text-[14px] font-semibold text-[#F4F3E5] hover:bg-[#213b1e] transition-colors"
                  >
                    Start Your Enquiry
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
