import React from 'react';
import { MessageCircle } from 'lucide-react';
import { siteConfig } from '../data/siteData';
import { PRLogo } from './AgriculturalIcons';
import { Link } from '../lib/router';

export const SiteFooter: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const whatsappText = encodeURIComponent(
    'Hello PR Enterprises, I would like to enquire about your agricultural products and export services.'
  );
  const whatsappHref = siteConfig.whatsappNumber
    ? `https://wa.me/${siteConfig.whatsappNumber.replace(/\D/g, '')}?text=${whatsappText}`
    : '/quote';

  return (
    <>
      <footer className="bg-[#213b1e] text-[#F4F3E5]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 pt-16 pb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#E4EDCE]/12">
            {/* Col 1 — Company */}
            <div className="lg:col-span-4">
              <Link to="/" aria-label="PR Enterprises Home">
                <PRLogo variant="light" />
              </Link>
              <p className="mt-4 text-[14px] leading-relaxed text-[#E4EDCE]/80 max-w-[300px]">
                Indian commercial B2B agricultural products and spices exporter supplying Grapes,
                Pomegranates, Onions, Turmeric, and Chillies.
              </p>
            </div>

            {/* Col 2 — Our 5 Products */}
            <div className="lg:col-span-2">
              <h3 className="font-display text-[13px] font-semibold uppercase tracking-[0.14em] text-[#E9A044] mb-4">
                Our Products
              </h3>
              <ul className="space-y-2.5 text-[14px] text-[#E4EDCE]/80">
                <li><Link to="/products/grapes" className="hover:text-white transition-colors">Grapes</Link></li>
                <li><Link to="/products/pomegranates" className="hover:text-white transition-colors">Pomegranates</Link></li>
                <li><Link to="/products/onions" className="hover:text-white transition-colors">Onions</Link></li>
                <li><Link to="/products/turmeric" className="hover:text-white transition-colors">Turmeric</Link></li>
                <li><Link to="/products/chillies" className="hover:text-white transition-colors">Chillies</Link></li>
              </ul>
            </div>

            {/* Col 3 — Company Information */}
            <div className="lg:col-span-2">
              <h3 className="font-display text-[13px] font-semibold uppercase tracking-[0.14em] text-[#E9A044] mb-4">
                Company
              </h3>
              <ul className="space-y-2.5 text-[14px] text-[#E4EDCE]/80">
                <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
                <li><Link to="/infrastructure" className="hover:text-white transition-colors">Infrastructure</Link></li>
                <li><Link to="/export-solutions" className="hover:text-white transition-colors">Quality &amp; Compliance</Link></li>
                <li><Link to="/gallery" className="hover:text-white transition-colors">Gallery</Link></li>
                <li><Link to="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
              </ul>
            </div>

            {/* Col 4 — Export Solutions */}
            <div className="lg:col-span-2">
              <h3 className="font-display text-[13px] font-semibold uppercase tracking-[0.14em] text-[#E9A044] mb-4">
                Export Solutions
              </h3>
              <ul className="space-y-2.5 text-[14px] text-[#E4EDCE]/80">
                <li><Link to="/export-solutions" className="hover:text-white transition-colors">Export Process</Link></li>
                <li><Link to="/export-solutions" className="hover:text-white transition-colors">Packaging</Link></li>
                <li><Link to="/export-solutions" className="hover:text-white transition-colors">Logistics</Link></li>
                <li><Link to="/export-solutions" className="hover:text-white transition-colors">Global Markets</Link></li>
                <li><Link to="/quote" className="hover:text-white transition-colors">Request a Quote</Link></li>
              </ul>
            </div>

            {/* Col 5 — Contact */}
            <div className="lg:col-span-2">
              <h3 className="font-display text-[13px] font-semibold uppercase tracking-[0.14em] text-[#E9A044] mb-4">
                Contact
              </h3>
              <ul className="space-y-2.5 text-[14px] text-[#E4EDCE]/80">
                <li>{siteConfig.phone ?? 'Phone pending verification'}</li>
                <li>{siteConfig.email ?? 'Email pending verification'}</li>
                <li>{siteConfig.registeredOffice ?? 'Nashik · Sangli · Manmad, India'}</li>
                <li>
                  <Link to="/locations" className="hover:text-white transition-colors underline underline-offset-4">
                    Locations &amp; Maps
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 pb-6 sm:pb-0 sm:pr-20 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-[#E4EDCE]/70">
            <p>© {currentYear} PR Enterprises. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-5">
              <Link to="/quote" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link to="/quote" className="hover:text-white transition-colors">Terms &amp; Conditions</Link>
              <span>
                Designed &amp; Developed by{' '}
                <a
                  href="https://www.uxgstudio.in"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#E9A044] hover:underline font-medium"
                >
                  UXG Studio
                </a>
              </span>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Quick-Enquiry Button */}
      <Link
        to={whatsappHref}
        target={siteConfig.whatsappNumber ? '_blank' : undefined}
        rel={siteConfig.whatsappNumber ? 'noreferrer' : undefined}
        aria-label="Connect with PR Enterprises on WhatsApp"
        title="Connect on WhatsApp"
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 h-12 w-12 sm:h-14 sm:w-14 rounded-full bg-[#25D366] hover:bg-[#1fb858] text-white shadow-xl flex items-center justify-center transition-transform duration-200 hover:scale-105"
      >
        <MessageCircle className="w-7 h-7 fill-white/15" />
      </Link>
    </>
  );
};
