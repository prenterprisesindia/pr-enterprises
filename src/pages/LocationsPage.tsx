import React, { useState } from 'react';
import {
  ArrowRight,
  ExternalLink,
  MapPin,
  Building2,
  PackageCheck,
  Truck,
  CheckCircle2,
} from 'lucide-react';
import { Link } from '../lib/router';
import { businessLocations } from '../data/siteData';
import { WorldExportMap } from '../components/WorldExportMap';

const facilityFunctions = [
  {
    icon: Building2,
    title: 'Registered Office',
    tag: 'Commercial & Trade Desk',
    desc: 'Handles buyer onboarding, commercial quotations, export documentation, and compliance verification.',
    note: 'Complete office address shared directly upon verified commercial enquiry.',
  },
  {
    icon: CheckCircle2,
    title: 'Sorting & Grading Coordination',
    tag: 'Origin Quality Control',
    desc: 'Coordinates farm-belt procurement, visual sorting, sizing, and specification checks across Maharashtra.',
    note: 'Aligned with Nashik, Sangli, and Manmad harvest schedules.',
  },
  {
    icon: PackageCheck,
    title: 'Packaging & Dispatch Staging',
    tag: 'Export Readiness',
    desc: 'Oversees ventilated cartons, bulk mesh sacks, palletization, and scheduled handover to freight carriers.',
    note: 'Facility inspection and dispatch details provided per confirmed order.',
  },
];

export const LocationsPage: React.FC = () => {
  const [selectedId, setSelectedId] = useState(businessLocations[0].id);
  const activeLocation =
    businessLocations.find((loc) => loc.id === selectedId) || businessLocations[0];

  const embedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    activeLocation.mapQuery
  )}&t=&z=11&ie=UTF8&iwloc=&output=embed`;

  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    activeLocation.mapQuery
  )}`;

  return (
    <div className="bg-[#FFFFFF] text-[#111111]">
      {/* 1. Split Hero */}
      <section className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10 pt-14 pb-16 lg:pt-20 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#142D20] mb-4">
              <span className="h-1.5 w-6 bg-[#C51E28] inline-block" />
              Business Locations · Maharashtra, India
            </div>
            <h1 className="font-display text-[40px] sm:text-[54px] font-bold leading-[1.04] tracking-[-0.03em] text-[#111111]">
              Find Us.
              <br />
              Connect With Us.
            </h1>
            <p className="mt-5 text-[16.5px] leading-relaxed text-[#525852] max-w-[540px]">
              PR Enterprises coordinates sourcing, grading, export packing, and bulk
              dispatch across Maharashtra&apos;s primary agricultural centers including{' '}
              <strong className="font-semibold text-[#111111]">
                Nashik, Sangli, and Manmad
              </strong>
              .
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/quote"
                className="inline-flex items-center gap-2 rounded-md bg-[#142D20] px-6 py-3.5 text-[14px] font-semibold text-white hover:bg-[#1e422f] transition-colors"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 border-b border-[#111111] pb-1 text-[14px] font-semibold text-[#111111] hover:text-[#142D20] hover:border-[#142D20] transition-colors"
              >
                <span>Contact Trade Desk</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-[#111111]/10 bg-[#E4EBDD]">
              <img
                src="/images/about-sorting.jpg"
                alt="PR Enterprises regional agricultural sorting and packing operations in Maharashtra"
                className="w-full h-[320px] sm:h-[400px] object-cover"
              />
              <div className="bg-white border-t border-[#111111]/10 px-5 py-3.5 flex flex-wrap items-center justify-between gap-2 text-[12.5px]">
                <span className="font-semibold text-[#111111] flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#C51E28] shrink-0" />
                  Nashik · Sangli · Manmad, Maharashtra
                </span>
                <span className="text-[#525852]">Agricultural &amp; Export Network</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Maharashtra Regional Hubs + Google Maps (#E4EBDD) */}
      <section className="bg-[#E4EBDD] py-16 lg:py-20">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-[640px]">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#142D20]">
                Regional Presence
              </p>
              <h2 className="font-display text-[32px] sm:text-[40px] font-bold leading-[1.08] tracking-[-0.025em] text-[#111111] mt-2">
                Maharashtra Regional Hubs.
              </h2>
              <p className="mt-3 text-[15.5px] leading-relaxed text-[#525852]">
                Select any regional center below to view its sourcing specialization and
                location on the interactive map.
              </p>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white border border-[#142D20]/15 px-4 py-2 text-[12.5px] font-semibold text-[#142D20] shrink-0">
              <MapPin className="w-4 h-4 text-[#C51E28] shrink-0" />
              Nashik · Sangli · Manmad
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Location Selector */}
            <div className="lg:col-span-5 flex flex-col gap-3.5">
              {businessLocations.map((loc) => {
                const isActive = loc.id === activeLocation.id;
                return (
                  <button
                    key={loc.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSelectedId(loc.id)}
                    className={`w-full text-left rounded-xl border p-5 transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#142D20] text-white border-[#142D20] shadow-md'
                        : 'bg-white text-[#111111] border-[#142D20]/10 hover:border-[#142D20]/35'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p
                          className={`text-[11px] font-bold uppercase tracking-[0.14em] ${
                            isActive ? 'text-[#E4EBDD]/80' : 'text-[#142D20]/70'
                          }`}
                        >
                          {loc.hubType}
                        </p>
                        <h3
                          className={`font-display text-[22px] font-bold mt-1 ${
                            isActive ? 'text-white' : 'text-[#111111]'
                          }`}
                        >
                          {loc.city}
                        </h3>
                        <p
                          className={`text-[13px] ${
                            isActive ? 'text-[#E4EBDD]/80' : 'text-[#525852]'
                          }`}
                        >
                          {loc.state}
                        </p>
                      </div>
                      <span
                        className={`h-9 w-9 rounded-full flex items-center justify-center shrink-0 ${
                          isActive
                            ? 'bg-white/15 text-white'
                            : 'bg-[#E4EBDD] text-[#142D20]'
                        }`}
                      >
                        <MapPin className="w-4 h-4" />
                      </span>
                    </div>

                    <p
                      className={`mt-3 text-[13.5px] leading-relaxed ${
                        isActive ? 'text-[#E4EBDD]/90' : 'text-[#525852]'
                      }`}
                    >
                      {loc.description}
                    </p>

                    <div
                      className={`mt-3.5 pt-3 border-t flex items-center justify-between gap-2 text-[12.5px] font-semibold ${
                        isActive
                          ? 'border-white/15 text-[#E4EBDD]'
                          : 'border-[#111111]/10 text-[#142D20]'
                      }`}
                    >
                      <span>{loc.focus}</span>
                      <span>{isActive ? 'Active on Map' : 'Select →'}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Interactive Google Map + Selected Hub Card */}
            <div className="lg:col-span-7 flex flex-col gap-4">
              <div className="rounded-xl overflow-hidden border border-[#142D20]/15 bg-white shadow-sm flex-1 min-h-[360px]">
                <iframe
                  key={activeLocation.id}
                  title={`Map of ${activeLocation.city}, ${activeLocation.state}`}
                  src={embedUrl}
                  className="w-full h-full min-h-[360px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <div className="rounded-xl bg-white border border-[#142D20]/15 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <img
                    src={activeLocation.image}
                    alt={`${activeLocation.city}, ${activeLocation.state}`}
                    className="w-16 h-16 rounded-lg object-cover shrink-0"
                  />
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#142D20]">
                      {activeLocation.city} · {activeLocation.state}
                    </p>
                    <p className="font-display text-[17px] font-bold text-[#111111]">
                      {activeLocation.focus}
                    </p>
                    <p className="text-[12.5px] text-[#525852] mt-0.5">
                      {activeLocation.addressNote}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md bg-[#142D20] px-4 py-2.5 text-[13px] font-semibold text-white hover:bg-[#1e422f] transition-colors"
                  >
                    <span>Get Directions</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <Link
                    to="/quote"
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#142D20]/25 px-4 py-2.5 text-[13px] font-semibold text-[#111111] hover:border-[#142D20] transition-colors"
                  >
                    <span>Enquire</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Operational Structure (#FFFFFF) */}
      <section className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10 py-16 lg:py-20">
        <div className="max-w-[640px] mb-10">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#142D20]">
            Operational Footprint
          </p>
          <h2 className="font-display text-[32px] sm:text-[40px] font-bold leading-[1.08] tracking-[-0.025em] text-[#111111] mt-2">
            Structured Across Every Stage.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {facilityFunctions.map(({ icon: Icon, title, tag, desc, note }) => (
            <div
              key={title}
              className="rounded-xl border border-[#111111]/10 bg-white p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-flex h-10 w-10 rounded-lg bg-[#E4EBDD] text-[#142D20] items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#142D20]/70">
                    {tag}
                  </span>
                </div>
                <h3 className="font-display text-[20px] font-bold text-[#111111]">
                  {title}
                </h3>
                <p className="mt-2 text-[14.5px] text-[#525852] leading-relaxed">
                  {desc}
                </p>
              </div>
              <p className="mt-5 pt-4 border-t border-[#111111]/10 text-[12.5px] text-[#525852]">
                {note}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Global Trade Connection (#142D20) */}
      <section className="bg-[#142D20] text-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#E4EBDD]/75">
              Origin to Destination
            </p>
            <h2 className="font-display text-[30px] sm:text-[38px] font-bold leading-[1.08] text-white mt-2">
              Sourced in Maharashtra. Ready for Global Trade.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#E4EBDD]/85">
              Whether you are importing into international markets or procuring
              commercial bulk lots domestically, our regional network connects directly
              with your logistics schedule.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/quote"
                className="inline-flex items-center gap-2 rounded-md bg-white px-5 py-3 text-[14px] font-semibold text-[#142D20] hover:bg-[#E4EBDD] transition-colors"
              >
                <span>Submit Export Enquiry</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/infrastructure"
                className="inline-flex items-center gap-2 rounded-md border border-white/25 px-5 py-3 text-[14px] font-semibold text-white hover:bg-white/10 transition-colors"
              >
                <Truck className="w-4 h-4" />
                <span>View Infrastructure</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-xl bg-[#E4EBDD] p-4 sm:p-6">
              <WorldExportMap />
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#142D20] font-medium px-1">
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#C51E28] inline-block shrink-0" />
                  Origin Hub: Maharashtra, India
                </span>
                <span>Destination eligibility confirmed per enquiry</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
