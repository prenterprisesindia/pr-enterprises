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
    <section className="relative overflow-hidden bg-[#E1EFC8] text-[#172716] border-b border-[#1E3F1C]/10 py-14 sm:py-16">
      {image && (
        <>
          <img
            src={image}
            alt=""
            aria-hidden="true"
            className="hidden lg:block absolute inset-y-0 right-0 w-[44%] h-full object-cover opacity-90"
          />
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-y-0 left-0 w-[62%] bg-[#E1EFC8]"
            style={{
              borderTopRightRadius: '45% 100%',
              borderBottomRightRadius: '35% 100%',
            }}
          />
        </>
      )}
      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-[12.5px] text-[#4B5A49]">
          {breadcrumbs.map((crumb, idx) => (
            <React.Fragment key={crumb.label}>
              {idx > 0 && <ChevronRight className="w-3.5 h-3.5 opacity-60" />}
              {crumb.to ? (
                <Link to={crumb.to} className="hover:text-[#1E3F1C] transition-colors">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-[#1E3F1C] font-semibold">{crumb.label}</span>
              )}
            </React.Fragment>
          ))}
        </nav>

        <div className="flex items-center gap-3 mb-2.5">
          <span className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#4B5A49]">
            {eyebrow}
          </span>
          <span className="h-[2px] w-10 bg-[#C9973E]" />
        </div>
        <h1 className="font-display text-[32px] sm:text-[42px] font-bold leading-[1.1] text-[#172716] max-w-[640px]">
          {title}
        </h1>
        <p className="mt-3 text-[15.5px] leading-relaxed text-[#334431] max-w-[540px]">
          {description}
        </p>
      </div>
    </section>
  );
};
