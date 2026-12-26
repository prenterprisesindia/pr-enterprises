import React from 'react';
import { ChevronRight } from 'lucide-react';
import { Link } from '../lib/router';

interface Breadcrumb {
  label: string;
  to?: string;
}

interface PageBannerProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs: Breadcrumb[];
  image?: string;
}

export const PageBanner: React.FC<PageBannerProps> = ({
  eyebrow,
  title,
  description,
  breadcrumbs,
  image,
}) => {
  return (
    <section className="relative overflow-hidden bg-[#31552C] text-[#F4F3E5] py-16 sm:py-20">
      {image && (
        <>
          <img
            src={image}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#18231A]/85 via-[#31552C]/80 to-[#31552C]/65" />
        </>
      )}
      <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-[12.5px] text-[#E4EDCE]/80">
          {breadcrumbs.map((crumb, idx) => (
            <React.Fragment key={crumb.label}>
              {idx > 0 && <ChevronRight className="w-3.5 h-3.5 opacity-60" />}
              {crumb.to ? (
                <Link to={crumb.to} className="hover:text-white transition-colors">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-[#E9A044] font-semibold">{crumb.label}</span>
              )}
            </React.Fragment>
          ))}
        </nav>

        <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#E9A044] mb-3 flex items-center gap-2.5">
          <span className="h-[2px] w-6 bg-[#E9A044]" />
          {eyebrow}
        </p>
        <h1 className="font-display text-[34px] sm:text-[46px] lg:text-[52px] font-bold leading-[1.1] text-white max-w-[780px]">
          {title}
        </h1>
        <p className="mt-4 text-[16px] sm:text-[17.5px] leading-relaxed text-[#E4EDCE]/90 max-w-[650px]">
          {description}
        </p>
      </div>
    </section>
  );
};
