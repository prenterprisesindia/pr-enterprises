import React, { useState, useEffect } from 'react';
import { Linkedin, Instagram, Facebook, Youtube, Mail, Phone, MapPin } from 'lucide-react';

const WhatsAppLogo: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M16.01 2.67C8.65 2.67 2.67 8.64 2.67 16c0 2.35.61 4.64 1.78 6.66L2.56 29.5l7.01-1.84A13.28 13.28 0 0 0 16.01 29.33c7.36 0 13.33-5.97 13.33-13.33 0-3.56-1.39-6.91-3.91-9.42a13.25 13.25 0 0 0-9.42-3.91zm0 24.44c-1.99 0-3.94-.54-5.64-1.55l-.4-.24-4.16 1.09 1.11-4.05-.26-.42A11.04 11.04 0 0 1 4.9 16c0-6.13 4.98-11.11 11.11-11.11 2.97 0 5.76 1.16 7.86 3.26a11.05 11.05 0 0 1 3.25 7.86c0 6.13-4.98 11.1-11.11 11.1zm6.09-8.32c-.33-.17-1.98-.98-2.29-1.09-.31-.11-.53-.17-.75.17-.22.33-.86 1.09-1.06 1.31-.19.22-.39.25-.72.08-.33-.17-1.41-.52-2.68-1.66-.99-.88-1.66-1.97-1.85-2.3-.19-.33-.02-.51.15-.68.15-.15.33-.39.5-.58.17-.19.22-.33.33-.56.11-.22.06-.42-.03-.58-.08-.17-.75-1.81-1.03-2.48-.27-.65-.55-.56-.75-.57h-.64c-.22 0-.58.08-.89.42-.31.33-1.17 1.14-1.17 2.78 0 1.64 1.2 3.22 1.36 3.44.17.22 2.35 3.59 5.7 5.03.8.34 1.42.55 1.9.7.8.25 1.53.22 2.1.13.64-.1 1.98-.81 2.26-1.59.28-.78.28-1.45.19-1.59-.08-.14-.31-.22-.64-.39z" />
  </svg>
);
import { siteConfig } from '../data/siteData';
import { Link } from '../lib/router';
import { supabase } from '../lib/supabase';

export const SiteFooter: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const [socialUrls, setSocialUrls] = useState({
    linkedin: siteConfig.social.linkedin || 'https://www.linkedin.com',
    instagram: siteConfig.social.instagram || 'https://www.instagram.com',
    facebook: siteConfig.social.facebook || 'https://www.facebook.com',
    youtube: siteConfig.social.youtube || 'https://www.youtube.com',
  });

  useEffect(() => {
    if (!supabase) return;
    supabase
      .from('site_settings')
      .select('setting_value')
      .eq('setting_key', 'social_links')
      .maybeSingle()
      .then(({ data }) => {
        if (data?.setting_value) {
          const val = data.setting_value as Record<string, string>;
          setSocialUrls((prev) => ({
            linkedin: val.linkedin?.trim() || prev.linkedin,
            instagram: val.instagram?.trim() || prev.instagram,
            facebook: val.facebook?.trim() || prev.facebook,
            youtube: val.youtube?.trim() || prev.youtube,
          }));
        }
      });
  }, []);

  const configuredSocial = [
    { label: 'LinkedIn', href: socialUrls.linkedin, Icon: Linkedin },
    { label: 'Instagram', href: socialUrls.instagram, Icon: Instagram },
    { label: 'Facebook', href: socialUrls.facebook, Icon: Facebook },
    { label: 'YouTube', href: socialUrls.youtube, Icon: Youtube },
  ];

  const whatsappText = encodeURIComponent(
    'Hello PR Enterprises, I would like to enquire about your agricultural products and export services.'
  );
  const whatsappHref = siteConfig.whatsappNumber
    ? `https://wa.me/${siteConfig.whatsappNumber.replace(/\D/g, '')}?text=${whatsappText}`
    : '/quote';

  return (
    <>
      <footer className="bg-[#142D20] text-[#FFFFFF]">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10 pt-14 pb-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/12">
            {/* Brand & Company Overview */}
            <div className="lg:col-span-4">
              <Link to="/" className="inline-flex items-center gap-3.5">
                <span className="h-11 w-11 rounded-md bg-white flex items-center justify-center overflow-hidden shrink-0">
                  <img
                    src="/images/pr-logo.png"
                    alt="PR Enterprises Logo"
                    className="h-full w-full object-contain p-0.5"
                  />
                </span>
                <span className="font-display text-[17px] font-bold tracking-[0.04em] uppercase text-white">
                  PR Enterprises India
                </span>
              </Link>
              <p className="mt-4 text-[13.5px] leading-relaxed text-[#E4EBDD]/78 max-w-[300px]">
                Exporter of grapes, pomegranates, red onions, turmeric and green chillies from
                India to domestic and global commercial buyers.
              </p>

              {/* Show Social Media Links only when official URLs are configured */}
              {configuredSocial.length > 0 && (
                <div className="mt-5 flex items-center gap-2.5">
                  {configuredSocial.map(({ label, href, Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={label}
                      className="h-8 w-8 rounded border border-white/25 text-white hover:bg-white hover:text-[#142D20] flex items-center justify-center transition-colors"
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Products */}
            <div className="lg:col-span-2">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#E4EBDD]/65 mb-4">
                Products
              </h3>
              <ul className="space-y-2.5 text-[13.5px] text-white/85">
                <li><Link to="/products/grapes" className="hover:text-white transition-colors">Grapes</Link></li>
                <li><Link to="/products/pomegranates" className="hover:text-white transition-colors">Pomegranates</Link></li>
                <li><Link to="/products/onions" className="hover:text-white transition-colors">Red Onions</Link></li>
                <li><Link to="/products/turmeric" className="hover:text-white transition-colors">Turmeric</Link></li>
                <li><Link to="/products/chillies" className="hover:text-white transition-colors">Green Chillies</Link></li>
              </ul>
            </div>

            {/* Export Solutions */}
            <div className="lg:col-span-2">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#E4EBDD]/65 mb-4">
                Export Solutions
              </h3>
              <ul className="space-y-2.5 text-[13.5px] text-white/85">
                <li><Link to="/export-solutions" className="hover:text-white transition-colors">Export Process</Link></li>
                <li><Link to="/infrastructure" className="hover:text-white transition-colors">Infrastructure</Link></li>
                <li><Link to="/export-solutions" className="hover:text-white transition-colors">Quality &amp; Compliance</Link></li>
                <li><Link to="/quote" className="hover:text-white transition-colors">Request a Quote</Link></li>
              </ul>
            </div>

            {/* Quick Navigation */}
            <div className="lg:col-span-2">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#E4EBDD]/65 mb-4">
                Quick Links
              </h3>
              <ul className="space-y-2.5 text-[13.5px] text-white/85">
                <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
                <li><Link to="/about" className="hover:text-white transition-colors">Company</Link></li>
                <li><Link to="/gallery" className="hover:text-white transition-colors">Gallery</Link></li>
                <li><Link to="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
                <li><Link to="/locations" className="hover:text-white transition-colors">Contact</Link></li>
              </ul>
            </div>

            {/* Contact & Business Locations (Hide Unconfigured Channels) */}
            <div className="lg:col-span-2">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#E4EBDD]/65 mb-4">
                Locations
              </h3>
              <ul className="space-y-2.5 text-[13.5px] text-white/85">
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#E4EBDD]/70 shrink-0 mt-0.5" />
                  <span>Maharashtra, India<br /><span className="text-[12px] text-white/65">Nashik · Sangli · Manmad</span></span>
                </li>
                {siteConfig.phone && (
                  <li>
                    <a href={`tel:${siteConfig.phone}`} className="inline-flex items-center gap-2 hover:text-white">
                      <Phone className="w-3.5 h-3.5 text-[#E4EBDD]/70" />
                      {siteConfig.phone}
                    </a>
                  </li>
                )}
                {siteConfig.email && (
                  <li>
                    <a href={`mailto:${siteConfig.email}`} className="inline-flex items-center gap-2 hover:text-white">
                      <Mail className="w-3.5 h-3.5 text-[#E4EBDD]/70" />
                      {siteConfig.email}
                    </a>
                  </li>
                )}
              </ul>
            </div>
          </div>

          {/* Bottom Legal & Credit Bar */}
          <div className="pt-7 pb-6 sm:pb-0 sm:pr-16 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-[#E4EBDD]/68">
            <p>© {currentYear} PR Enterprises India. All rights reserved.</p>
            <div className="flex flex-wrap items-center justify-center gap-5">
              <Link to="/privacy-policy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms-conditions" className="hover:text-white transition-colors">
                Terms &amp; Conditions
              </Link>
              <Link to="/admin" className="hover:text-white transition-colors">
                Admin
              </Link>
              <span>
                Designed &amp; Developed by{' '}
                <a
                  href="https://www.uxgstudio.in"
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-white hover:underline"
                >
                  UXG Studio
                </a>
              </span>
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
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 h-13 w-13 rounded-full bg-[#25D366] hover:bg-[#1fb858] text-white shadow-xl flex items-center justify-center transition-transform duration-200 hover:scale-105"
      >
        <WhatsAppLogo className="w-7 h-7" />
      </Link>
    </>
  );
};
