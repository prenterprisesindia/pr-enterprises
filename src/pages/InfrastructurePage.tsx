import React from 'react';
import { ArrowRight, MapPin, ShieldCheck, Package, Truck, Layers, Warehouse, Factory } from 'lucide-react';
import { PageBanner } from '../components/PageBanner';
import { Link } from '../lib/router';
import { businessLocations } from '../data/siteData';

const operations = [
  {
    id: 'processing',
    title: 'Factory & Processing Facilities',
    description:
      'Organized handling workflows aligned with agricultural export standards across fresh produce and spices. Verified facility ownership and capacities are shared directly upon confirmation.',
    icon: Factory,
  },
  {
    id: 'sorting',
    title: 'Product Sorting & Grading',
    description:
      'Consistent visual selection, sizing, and lot separation tailored to importer specifications for grapes, pomegranates, onions, turmeric, and green chillies.',
    icon: Layers,
  },
  {
    id: 'quality',
    title: 'Quality Inspection',
    description:
      'Stage-wise inspection checkpoints prior to packing and dispatch to maintain commercial uniformity and buyer specification compliance.',
    icon: ShieldCheck,
  },
  {
    id: 'packaging',
    title: 'Export Packaging',
    description:
      'Product-appropriate export cartons, ventilated crates, and bulk agricultural sacks supporting safe transit and custom buyer packing requests.',
    icon: Package,
  },
  {
    id: 'warehouse',
    title: 'Warehouse & Storage',
    description:
      'Structured staging and holding areas prior to commercial dispatch, supporting temperature-aware handling where applicable.',
    icon: Warehouse,
  },
  {
    id: 'dispatch',
    title: 'Dispatch Coordination',
    description:
      'Scheduled loading, palletization, documentation handover, and coordination with freight and port logistics partners.',
    icon: Truck,
  },
];

const galleryShots = [
  {
    src: '/images/infra-facility.jpg',
    title: 'Sorting & Export Packing Line',
    note: 'Export Packing',
  },
  {
    src: '/images/about-sorting.jpg',
    title: 'Fresh Produce Inspection Team',
    note: 'Quality & Sorting',
  },
  {
    src: '/images/hero-vineyard.jpg',
    title: 'Harvest Staging & Crates',
    note: 'Origin Harvest',
  },
];

export const InfrastructurePage: React.FC = () => {
  return (
    <div className="bg-[#FFFFFF] text-[#111111]">
      <PageBanner
        eyebrow="Infrastructure & Operations"
        title="From Origin to Destination."
        description="A disciplined operational framework covering sorting, grading, quality inspection, export packaging, storage, and dispatch coordination."
        image="/images/infra-facility.jpg"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Infrastructure' }]}
      />

      {/* 6 Core Operational Areas */}
      <section className="bg-[#FFFFFF] py-18 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-[640px] mb-14">
            <p className="eyebrow mb-3">Operational Framework</p>
            <h2 className="font-display text-[32px] sm:text-[42px] font-bold text-[#111111]">
              Built for Export Reliability.
            </h2>
            <p className="mt-4 text-[16px] text-[#525852]">
              Every shipment stage is coordinated transparently around buyer requirements. Specific
              facility capabilities, addresses, and operational specifications are confirmed on
              verified enquiry.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
            {operations.map((op) => {
              const Icon = op.icon;
              return (
                <div key={op.id} className="border-t border-[#111111]/12 pt-6">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#E4EBDD] text-[#142D20] mb-4">
                    <Icon className="w-5 h-5" />
                  </span>
                  <h3 className="font-display text-[20px] font-bold text-[#111111]">
                    {op.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#525852]">
                    {op.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Representative Visual Gallery */}
      <section className="bg-[#E4EBDD] py-18 lg:py-22">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="eyebrow mb-2">Facility Visuals</p>
              <h2 className="font-display text-[30px] sm:text-[38px] font-bold text-[#111111]">
                Operational Preview
              </h2>
            </div>
            <p className="text-[12.5px] text-[#525852] max-w-[380px]">
              Clean, organized handling across sorting, grading, and export packaging.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {galleryShots.map((shot) => (
              <div key={shot.title} className="bg-[#FFFFFF] overflow-hidden">
                <div className="aspect-[16/10] overflow-hidden bg-[#142D20]">
                  <img
                    src={shot.src}
                    alt={shot.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="px-5 py-4 flex items-center justify-between gap-2 border-b border-[#111111]/8">
                  <span className="font-display text-[15px] font-semibold text-[#111111]">
                    {shot.title}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#525852]">
                    {shot.note}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Regional Hub Locations Summary */}
      <section className="bg-[#FFFFFF] py-18 lg:py-22">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="eyebrow mb-2">Verified Regional Hubs</p>
              <h2 className="font-display text-[30px] sm:text-[38px] font-bold text-[#111111]">
                Maharashtra Sourcing &amp; Dispatch
              </h2>
            </div>
            <Link
              to="/locations"
              className="inline-flex items-center gap-2 pb-1 border-b border-[#111111] text-[13.5px] font-semibold text-[#111111] hover:border-[#C51E28] transition-colors shrink-0"
            >
              <span>View Interactive Maps</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {businessLocations.map((loc) => (
              <div key={loc.id} className="border-t border-[#111111]/15 pt-5">
                <p className="inline-flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#142D20]">
                  <MapPin className="w-3.5 h-3.5 text-[#C51E28]" />
                  {loc.hubType}
                </p>
                <h3 className="mt-2 font-display text-[22px] font-bold text-[#111111]">
                  {loc.city}, India
                </h3>
                <p className="mt-1.5 text-[14px] text-[#525852]">{loc.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
