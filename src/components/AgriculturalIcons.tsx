import React from 'react';

interface IconProps {
  className?: string;
}

/** Refined bespoke geometric emblem for PR Enterprises */
export const PRLogo: React.FC<{ variant?: 'light' | 'dark' }> = ({ variant = 'dark' }) => {
  const textColor = variant === 'light' ? 'text-[#F4F3E5]' : 'text-[#18231A]';
  const subColor = variant === 'light' ? 'text-[#E4EDCE]/80' : 'text-[#60695D]';
  const badgeBg = variant === 'light' ? 'bg-[#E4EDCE]' : 'bg-[#31552C]';
  const leafFill = variant === 'light' ? '#31552C' : '#E4EDCE';
  const accentFill = '#E9A044';

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <span
        className={`flex h-10 w-10 items-center justify-center rounded-lg ${badgeBg} shrink-0 transition-transform duration-300 group-hover:scale-[1.03]`}
      >
        <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" aria-hidden="true">
          <path
            d="M16 27C16 27 7 22.2 7 13.5C7 9.4 10.6 6 16 5C21.4 6 25 9.4 25 13.5C25 22.2 16 27 16 27Z"
            stroke={leafFill}
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16 26V11"
            stroke={leafFill}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M16 18L11.5 14.5M16 15L20.5 12"
            stroke={leafFill}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="16" cy="8.5" r="2" fill={accentFill} />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className={`font-display text-[17px] font-bold tracking-tight ${textColor}`}>
          PR Enterprises
        </span>
        <span className={`text-[10.5px] font-medium uppercase tracking-[0.14em] mt-1 ${subColor}`}>
          Agri Exports · India
        </span>
      </span>
    </span>
  );
};

/* Custom Agricultural Line Icons — Category Strip & Mega Menu */
export const GrapesIcon: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 40 40" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 11C20 7.5 22.5 5 26 5" />
    <path d="M20 10C17.5 7 14 6.5 11.5 8.5C13.5 11 16.5 11.5 20 10Z" />
    <circle cx="15" cy="17" r="3.4" />
    <circle cx="25" cy="17" r="3.4" />
    <circle cx="20" cy="16" r="3.4" />
    <circle cx="17.5" cy="23.5" r="3.4" />
    <circle cx="22.5" cy="23.5" r="3.4" />
    <circle cx="20" cy="29.5" r="3.4" />
  </svg>
);

export const PomegranateIcon: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 40 40" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M16 10.5L15 6L18.5 8.5L20 5.5L21.5 8.5L25 6L24 10.5" />
    <circle cx="20" cy="22" r="11.5" />
    <path d="M14.5 19.5C15 16.5 17 15 19.5 14.8" />
    <circle cx="18" cy="24" r="1" fill="currentColor" stroke="none" />
    <circle cx="22.5" cy="23" r="1" fill="currentColor" stroke="none" />
    <circle cx="20.5" cy="27" r="1" fill="currentColor" stroke="none" />
    <circle cx="24" cy="27.2" r="0.9" fill="currentColor" stroke="none" />
  </svg>
);

export const OnionIcon: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 40 40" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 7C20 11 10 15.5 10 24.5C10 30 14.5 33.5 20 33.5C25.5 33.5 30 30 30 24.5C30 15.5 20 11 20 7Z" />
    <path d="M20 7V33.5" />
    <path d="M20 12C16.2 16 14.5 20 14.5 24.5C14.5 28.5 16.8 31.8 20 33.5" />
    <path d="M20 12C23.8 16 25.5 20 25.5 24.5C25.5 28.5 23.2 31.8 20 33.5" />
    <path d="M17.5 33.5L16.5 36M20 33.5V36.5M22.5 33.5L23.5 36" />
  </svg>
);

export const TurmericIcon: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 40 40" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M9 28.5C7 26.5 8 23.5 11.5 21.5C15 19.5 21 17 24.5 13C27 10 30.5 9.5 32 11.5C33.5 13.5 32.5 17 29.5 19.5C25 23 19.5 26 14 29C12 30 10.2 29.7 9 28.5Z" />
    <path d="M21 22.5L24 27C25.5 29 28.5 29.5 30 28C31.5 26.5 31 24 29 22.5L26 20.5" />
    <path d="M15 20.5L13 15.5C12.2 13.5 13.5 11.5 15.5 11.5C17.2 11.5 18.2 12.8 19 15" />
    <path d="M14.5 24.5L16 26.5M19 21.5L20.5 23.5M25 16L26.5 17.8" />
  </svg>
);

export const ChilliIcon: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 40 40" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M27.5 12C28.5 8.5 31 6.5 33.5 6" />
    <path d="M23.5 12.5C25 11 29.5 11.5 30.5 14C31.5 16.5 29.5 21.5 24.5 26.5C19 32 11.5 33.5 8.5 32.5C7 32 7.5 30 9.5 29C13 27.5 17 24.5 20 20.5C22 18 22.2 14 23.5 12.5Z" />
    <path d="M22.5 14C24.5 15 26.5 16.5 28 17.5" />
  </svg>
);

export const AllProductsIcon: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 40 40" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="7" y="7" width="11" height="11" rx="2.5" />
    <rect x="22" y="7" width="11" height="11" rx="2.5" />
    <rect x="7" y="22" width="11" height="11" rx="2.5" />
    <rect x="22" y="22" width="11" height="11" rx="2.5" />
  </svg>
);

/* Custom Workflow Stage Line Illustrations */
export const WorkflowIcon: React.FC<{ id: string; className?: string }> = ({
  id,
  className = 'w-10 h-10',
}) => {
  switch (id) {
    case 'requirement':
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="10" y="7" width="24" height="34" rx="3" />
          <path d="M16 15H28M16 21H28M16 27H22" />
          <circle cx="32" cy="31" r="7" fill="#E4EDCE" />
          <path d="M29.5 31L31.2 32.8L34.8 29" />
        </svg>
      );
    case 'sourcing':
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M8 36H40" />
          <path d="M14 36C14 27 20 20 24 14C28 20 34 27 34 36" />
          <path d="M24 36V14" />
          <path d="M24 14C24 9.5 27.5 7 32 7C32 11.5 29 14 24 14Z" fill="#E4EDCE" />
          <path d="M24 22C24 18 20 15.5 16 15.5C16 19.5 19 22 24 22Z" fill="#E4EDCE" />
        </svg>
      );
    case 'inspection':
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="21" cy="21" r="11" />
          <path d="M29 29L39 39" strokeWidth="2.2" />
          <path d="M16.5 21.5L19.5 24.5L25.5 18" />
        </svg>
      );
    case 'packaging':
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M24 6L40 14.5V33.5L24 42L8 33.5V14.5L24 6Z" />
          <path d="M8 14.5L24 23L40 14.5" />
          <path d="M24 23V42" />
          <path d="M16 10.2L32 18.7" />
        </svg>
      );
    case 'documentation':
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 7H30L37 14V41H12V7Z" />
          <path d="M30 7V14H37" />
          <path d="M17 20H31M17 26H31M17 32H25" />
          <circle cx="31" cy="34" r="5" fill="#E4EDCE" />
          <path d="M29 34L30.5 35.5L33 32.5" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M7 28L12 18H36L41 28L24 34L7 28Z" />
          <path d="M16 18V12H32V18" />
          <path d="M24 12V7" />
          <path d="M6 37C10 35 14 39 18 37C22 35 26 39 30 37C34 35 38 39 42 37" />
        </svg>
      );
  }
};
