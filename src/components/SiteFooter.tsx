import React from 'react';
import { Linkedin, Instagram, Facebook, Youtube, MessageCircle } from 'lucide-react';
import { siteConfig } from '../data/siteData';
import { Link } from '../lib/router';

export const SiteFooter: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const whatsappText = encodeURIComponent(
    'Hello PR Enterprises, I would like to enquire about your agricultural products and export services.'
  );
  const whatsappHref = siteConfig.whatsappNumber
    ? `https://wa.me/${siteConfig.whatsappNumber.replace(/\D/g, '')}?text=${whatsappText}`
    : '/quote';

  const socialItems = [
    { label: 'LinkedIn', href: siteConfig.social.linkedin, Icon: Linkedin },
    { label: 'Instagram', href: siteConfig.social.instagram, Icon: Instagram },
    { label: 'Facebook', href: siteConfig.social.facebook, Icon: Facebook },
    { label: 'YouTube', href: siteConfig.social.youtube, Icon: Youtube },
  ];

  return (
    <>
      <footer className="bg-[#1E3F1C] text-[#F4F3E5]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-0 items-start">
            {/* Col 1: White PR Mark + Brand */}
            <div className="lg:col-span-4 lg:pr-8 flex items-center gap-4 lg:border-r lg:border-white/15">
              <Link to="/" className="inline-flex items-center gap-4 group">
                <span className="h-12 w-12 rounded-md bg-white flex items-center justify-center overflow-hidden shrink-0">
                  <img
                    src="/images/pr-logo.png"
                    alt="PR Enterprises Logo"
                    className="h-full w-full object-contain p-1"
                  />
                </span>
                <div>
                  <p className="font-display text-[20px] font-bold text-white leading-tight">
                    PR Enterprises
                  </p>
                  <p className="text-[12px] text-[#E4EDCE]/80 mt-0.5">
                    Indian Agricultural Products &amp; Spices Exporter
                  </p>
                </div>
              </Link>
            </div>

            {/* Col 2: Quick Links */}
            <div className="lg:col-span-2 lg:px-7">
              <h3 className="text-[13px] font-bold text-white mb-3">Quick Links</h3>
              <ul className="space-y-2 text-[13px] text-[#E4EDCE]/80">
                <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
                <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
                <li><Link to="/products" className="hover:text-white transition-colors">Products</Link></li>
                <li><Link to="/infrastructure" className="hover:text-white transition-colors">Infrastructure</Link></li>
              </ul>
            </div>

            {/* Col 3: Export */}
            <div className="lg:col-span-2 lg:px-7">
              <h3 className="text-[13px] font-bold text-white mb-3">Export</h3>
              <ul className="space-y-2 text-[13px] text-[#E4EDCE]/80">
                <li><Link to="/export-solutions" className="hover:text-white transition-colors">Export Process</Link></li>
                <li><Link to="/locations" className="hover:text-white transition-colors">Our Locations</Link></li>
                <li><Link to="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
                <li><Link to="/locations" className="hover:text-white transition-colors">Contact</Link></li>
              </ul>
            </div>

            {/* Col 4: Connect With Us */}
            <div className="lg:col-span-2 lg:px-7 lg:border-l lg:border-white/15">
              <h3 className="text-[13px] font-bold text-white mb-3">Connect With Us</h3>
              <div className="flex items-center gap-2.5">
                {socialItems.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href || '#'}
                    target={href ? '_blank' : undefined}
                    rel={href ? 'noreferrer' : undefined}
                    aria-label={label}
                    onClick={
                      href
                        ? undefined
                        : (e) => {
                            e.preventDefault();
                          }
                    }
                    className={`h-8 w-8 rounded bg-white text-[#1E3F1C] flex items-center justify-center transition-colors ${
                      href ? 'hover:bg-[#E1EFC8]' : 'opacity-85 hover:opacity-100'
                    }`}
                    title={href ? label : `${label} — Link pending verification`}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Col 5: Credit */}
            <div className="lg:col-span-2 lg:pl-7 lg:pr-14 lg:border-l lg:border-white/15 text-[12px] text-[#E4EDCE]/75 space-y-1">
              <p>Designed &amp; Developed by</p>
              <a
                href="https://www.uxgstudio.in"
                target="_blank"
                rel="noreferrer"
                className="font-bold text-white hover:text-[#E9A044] transition-colors inline-block"
              >
                UXG Studio
              </a>
              <p className="text-[11px] text-[#E4EDCE]/55 pt-2">© {currentYear} PR Enterprises</p>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <Link
        to={whatsappHref}
        target={siteConfig.whatsappNumber ? '_blank' : undefined}
        rel={siteConfig.whatsappNumber ? 'noreferrer' : undefined}
        aria-label="Connect with PR Enterprises on WhatsApp"
        title="Connect on WhatsApp"
        className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 h-12 w-12 sm:h-13 sm:w-13 rounded-full bg-[#25D366] hover:bg-[#1fb858] text-white shadow-xl flex items-center justify-center transition-transform duration-200 hover:scale-105 border-2 border-white"
      >
        <MessageCircle className="w-6 h-6 fill-white/15" />
      </Link>
    </>
  );
};
