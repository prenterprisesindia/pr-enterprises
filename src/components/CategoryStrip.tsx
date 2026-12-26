import React from 'react';
import {
  GrapesIcon,
  PomegranateIcon,
  OnionIcon,
  TurmericIcon,
  ChilliIcon,
  AllProductsIcon,
} from './AgriculturalIcons';
import { Link } from '../lib/router';

const stripItems = [
  { to: '/products/grapes', label: 'Grapes', icon: GrapesIcon, sub: 'Fresh Fruits' },
  { to: '/products/pomegranates', label: 'Pomegranates', icon: PomegranateIcon, sub: 'Fresh Fruits' },
  { to: '/products/onions', label: 'Onions', icon: OnionIcon, sub: 'Fresh Vegetables' },
  { to: '/products/turmeric', label: 'Turmeric', icon: TurmericIcon, sub: 'Spices' },
  { to: '/products/chillies', label: 'Chillies', icon: ChilliIcon, sub: 'Spices' },
  { to: '/products', label: 'All Products', icon: AllProductsIcon, sub: 'View All 5' },
];

export const CategoryStrip: React.FC = () => {
  return (
    <section
      aria-label="Quick Product Category Navigation"
      className="bg-[#E4EDCE] border-b border-[#31552C]/12"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-3 md:grid-cols-6 divide-x divide-[#31552C]/10 border-x border-[#31552C]/10">
          {stripItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.label}
                to={item.to}
                className="group flex flex-col items-center justify-center py-5 px-3 hover:bg-[#31552C] transition-colors duration-250"
              >
                <span className="h-12 w-12 rounded-full bg-[#F4F3E5] group-hover:bg-[#E4EDCE] flex items-center justify-center text-[#31552C] transition-transform duration-250 group-hover:-translate-y-0.5 mb-2.5 shadow-sm">
                  <Icon className="w-7 h-7" />
                </span>
                <span className="font-display text-[13.5px] font-semibold text-[#18231A] group-hover:text-[#F4F3E5] transition-colors">
                  {item.label}
                </span>
                <span className="text-[11px] text-[#60695D] group-hover:text-[#E4EDCE]/80 transition-colors mt-0.5">
                  {item.sub}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
