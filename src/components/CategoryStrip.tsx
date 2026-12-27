import React from 'react';
import { Link } from '../lib/router';

const stripItems = [
  {
    to: '/products?category=fresh-fruits',
    label: 'Fruits',
    icon: (
      <svg viewBox="0 0 36 36" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M18 9C18 6.5 20 5 22.5 5" />
        <path d="M18 8.5C15.8 6 12.8 5.8 11 7.5C12.8 9.6 15.5 10 18 8.5Z" />
        <circle cx="13.5" cy="14.5" r="2.8" />
        <circle cx="22.5" cy="14.5" r="2.8" />
        <circle cx="18" cy="14" r="2.8" />
        <circle cx="15.5" cy="20" r="2.8" />
        <circle cx="20.5" cy="20" r="2.8" />
        <circle cx="18" cy="25.5" r="2.8" />
      </svg>
    ),
  },
  {
    to: '/products?category=fresh-vegetables',
    label: 'Vegetables',
    icon: (
      <svg viewBox="0 0 36 36" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M18 29V15" />
        <path d="M13 21C9.5 20 7.5 16.5 9 13C10.2 10.2 13 9.5 15 10.5C15.8 7.8 20.2 7.8 21 10.5C23 9.5 25.8 10.2 27 13C28.5 16.5 26.5 20 23 21" />
        <path d="M13 21L18 29L23 21" />
      </svg>
    ),
  },
  {
    to: '/products?category=spices',
    label: 'Spices',
    icon: (
      <svg viewBox="0 0 36 36" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M6 19H30C29.5 25.5 24.5 29 18 29C11.5 29 6.5 25.5 6 19Z" />
        <path d="M12 19C13 15.5 23 15.5 24 19" />
        <path d="M22 15.5L28 7.5" strokeWidth="2" />
      </svg>
    ),
  },
  {
    to: '/products',
    label: 'Fresh Produce',
    icon: (
      <svg viewBox="0 0 36 36" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M8 27C8 17 15 9 28 8C27 21 19 28 8 27Z" />
        <path d="M8 27L22 13" />
        <path d="M14 21V15M18 17H23" />
      </svg>
    ),
  },
  {
    to: '/export-solutions',
    label: 'Export Products',
    icon: (
      <svg viewBox="0 0 36 36" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M18 6L30 12V24L18 30L6 24V12L18 6Z" />
        <path d="M6 12L18 18L30 12M18 18V30" />
        <path d="M12 9L24 15" />
      </svg>
    ),
  },
];

export const CategoryStrip: React.FC = () => {
  return (
    <section
      aria-label="Product Category Navigation"
      className="bg-[#FBF9F2] border-y border-[#1E3F1C]/10"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-y sm:divide-y-0 lg:divide-x divide-[#C9973E]/30">
          {stripItems.map((item, idx) => (
            <Link
              key={item.label}
              to={item.to}
              className={`group flex items-center justify-center gap-3 py-4.5 px-4 text-[#1E3F1C] hover:bg-[#E1EFC8]/55 transition-colors duration-200 ${
                idx === 4 ? 'col-span-2 sm:col-span-1' : ''
              }`}
            >
              <span className="text-[#1E3F1C] transition-transform duration-200 group-hover:scale-110 shrink-0">
                {item.icon}
              </span>
              <span className="text-[14px] font-semibold tracking-tight text-[#172716]">
                {item.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
