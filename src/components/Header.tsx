import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { featuredProducts, productCategories, siteConfig } from '../data/siteData';
import { Link, useRouter } from '../lib/router';

const HeaderWhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M16.01 2.67C8.65 2.67 2.67 8.64 2.67 16c0 2.35.61 4.64 1.78 6.66L2.56 29.5l7.01-1.84A13.28 13.28 0 0 0 16.01 29.33c7.36 0 13.33-5.97 13.33-13.33 0-3.56-1.39-6.91-3.91-9.42a13.25 13.25 0 0 0-9.42-3.91zm0 24.44c-1.99 0-3.94-.54-5.64-1.55l-.4-.24-4.16 1.09 1.11-4.05-.26-.42A11.04 11.04 0 0 1 4.9 16c0-6.13 4.98-11.11 11.11-11.11 2.97 0 5.76 1.16 7.86 3.26a11.05 11.05 0 0 1 3.25 7.86c0 6.13-4.98 11.1-11.11 11.1zm6.09-8.32c-.33-.17-1.98-.98-2.29-1.09-.31-.11-.53-.17-.75.17-.22.33-.86 1.09-1.06 1.31-.19.22-.39.25-.72.08-.33-.17-1.41-.52-2.68-1.66-.99-.88-1.66-1.97-1.85-2.3-.19-.33-.02-.51.15-.68.15-.15.33-.39.5-.58.17-.19.22-.33.33-.56.11-.22.06-.42-.03-.58-.08-.17-.75-1.81-1.03-2.48-.27-.65-.55-.56-.75-.57h-.64c-.22 0-.58.08-.89.42-.31.33-1.17 1.14-1.17 2.78 0 1.64 1.2 3.22 1.36 3.44.17.22 2.35 3.59 5.7 5.03.8.34 1.42.55 1.9.7.8.25 1.53.22 2.1.13.64-.1 1.98-.81 2.26-1.59.28-.78.28-1.45.19-1.59-.08-.14-.31-.22-.64-.39z" />
  </svg>
);

interface NavItem {
  label: string;
  href: string;
  menu?: 'products' | 'global';
}

const navItems: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Company', href: '/about' },
  { label: 'Products', href: '/products', menu: 'products' },
  { label: 'Infrastructure', href: '/infrastructure' },
  { label: 'Global Trade', href: '/export-solutions', menu: 'global' },
  { label: 'Contact', href: '/locations' },
];

const globalTradeLinks = [
  { label: 'Export Process', desc: 'Enquiry to shipment workflow', href: '/export-solutions' },
  { label: 'Quality & Compliance', desc: 'Grading & inspection standards', href: '/export-solutions' },
  { label: 'Packaging & Logistics', desc: 'Export cartons & dispatch handling', href: '/infrastructure' },
  { label: 'Regional Locations', desc: 'Maharashtra sourcing network', href: '/locations' },
  { label: 'Buyer FAQ', desc: 'Answers for bulk buyers', href: '/faq' },
];

export const Header: React.FC = () => {
  const { path, navigate } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<'products' | 'global' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<'products' | 'global' | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
    setMobileExpanded(null);
  }, [path]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const isActive = (href: string) =>
    href === '/' ? path === '/' : path === href || path.startsWith(`${href}/`);

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 w-full bg-[#FFFFFF] transition-all duration-200 ${
        scrolled
          ? 'border-b border-[#111111]/12 shadow-[0_1px_12px_rgba(17,17,17,0.05)]'
          : 'border-b border-[#111111]/8'
      }`}
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10 h-[72px] flex items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center gap-4">
        {/* Left: Clean Navigation Links on Desktop, Brand on Mobile */}
        <div className="flex items-center gap-6 lg:justify-self-start">
          <Link
            to="/"
            className="inline-flex lg:hidden items-center gap-2.5 shrink-0"
            aria-label="PR Enterprises India — Home"
          >
            <img
              src="/images/pr-logo.png"
              alt="PR Enterprises Logo"
              className="h-8 w-10 object-contain"
            />
            <span className="font-display text-[14px] font-bold tracking-[0.04em] uppercase text-[#111111]">
              PR Enterprises
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-5 xl:gap-6" aria-label="Primary navigation">
            {navItems.map((item) => {
              const active = isActive(item.href);
              const isOpen = item.menu && openMenu === item.menu;

              if (item.menu) {
                return (
                  <div
                    key={item.label}
                    className="relative py-2"
                    onMouseEnter={() => setOpenMenu(item.menu!)}
                    onMouseLeave={() => setOpenMenu(null)}
                  >
                    <button
                      type="button"
                      onClick={() => navigate(item.href)}
                      aria-expanded={Boolean(isOpen)}
                      className={`relative py-1 inline-flex items-center gap-1 text-[13px] font-semibold tracking-[-0.005em] transition-colors cursor-pointer whitespace-nowrap ${
                        active || isOpen
                          ? 'text-[#142D20]'
                          : 'text-[#111111]/75 hover:text-[#142D20]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 opacity-60 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 opacity-100' : ''
                        }`}
                      />
                      {active && (
                        <motion.span
                          layoutId="header-active-bar"
                          transition={{ type: 'spring', stiffness: 450, damping: 36 }}
                          className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#C51E28]"
                        />
                      )}
                    </button>
                  </div>
                );
              }

              return (
                <Link
                  key={item.label}
                  to={item.href}
                  className={`relative py-1 text-[13px] font-semibold tracking-[-0.005em] transition-colors whitespace-nowrap ${
                    active
                      ? 'text-[#142D20]'
                      : 'text-[#111111]/75 hover:text-[#142D20]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="header-active-bar"
                      transition={{ type: 'spring', stiffness: 450, damping: 36 }}
                      className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#C51E28]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Center: Official PR Enterprises Logo */}
        <Link
          to="/"
          className="hidden lg:inline-flex lg:justify-self-center items-center gap-2.5 shrink-0 group px-3"
          aria-label="PR Enterprises India — Home"
        >
          <img
            src="/images/pr-logo.png"
            alt="PR Enterprises Logo"
            className="h-9 w-11 object-contain transition-transform duration-300 group-hover:scale-[1.04]"
          />
          <span className="font-display text-[13.5px] font-bold tracking-[0.06em] uppercase text-[#111111] whitespace-nowrap">
            PR Enterprises
          </span>
        </Link>

        {/* Right: Phone + WhatsApp + Login + Pill CTA */}
        <div className="hidden lg:flex lg:justify-self-end items-center gap-2.5">
          {siteConfig.phone && (
            <a
              href={`tel:${siteConfig.phone.replace(/\s+/g, '')}`}
              className="hidden xl:inline-block text-[12.5px] font-semibold text-[#111111]/80 hover:text-[#142D20] whitespace-nowrap mr-1"
            >
              {siteConfig.phone}
            </a>
          )}
          {siteConfig.whatsappNumber && (
            <a
              href={`https://wa.me/${siteConfig.whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent('Hello PR Enterprises, I would like to enquire about your agricultural products and export services.')}`}
              target="_blank"
              rel="noreferrer"
              aria-label={`WhatsApp PR Enterprises (${siteConfig.phone || siteConfig.whatsappNumber})`}
              title={`WhatsApp: ${siteConfig.phone || siteConfig.whatsappNumber}`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#25D366] text-white hover:bg-[#1fb858] transition-colors shrink-0"
            >
              <HeaderWhatsAppIcon className="w-4.5 h-4.5" />
            </a>
          )}
          <Link
            to="/login"
            className="inline-flex items-center rounded-full border border-[#142D20]/25 px-4 py-2 text-[12.5px] font-semibold text-[#142D20] hover:bg-[#E4EBDD]/60 transition-colors whitespace-nowrap"
          >
            Login
          </Link>
          <Link
            to="/quote"
            className="inline-flex items-center gap-2 rounded-full bg-[#2D4722] px-5 py-2.5 text-[12.5px] font-semibold text-white hover:bg-[#142D20] transition-colors whitespace-nowrap group"
          >
            <span>Request a Quote</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Mobile Actions */}
        <div className="flex lg:hidden items-center gap-2 shrink-0">
          {siteConfig.whatsappNumber && (
            <a
              href={`https://wa.me/${siteConfig.whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent('Hello PR Enterprises, I would like to enquire about your agricultural products and export services.')}`}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp PR Enterprises"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-[#25D366] text-white"
            >
              <HeaderWhatsAppIcon className="w-5 h-5" />
            </a>
          )}
          <Link
            to="/quote"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-md bg-[#142D20] px-4 py-2 text-[12.5px] font-semibold text-white"
          >
            <span>Request a Quote</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#111111]/12 text-[#111111] hover:bg-[#E4EBDD]/60 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Desktop Products Dropdown */}
      <AnimatePresence>
        {openMenu === 'products' && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={() => setOpenMenu('products')}
            onMouseLeave={() => setOpenMenu(null)}
            className="hidden lg:block absolute left-0 right-0 top-full bg-[#FFFFFF] border-b border-[#111111]/10 shadow-[0_12px_32px_rgba(17,17,17,0.06)]"
          >
            <div className="mx-auto max-w-[1360px] px-10 py-9 grid grid-cols-12 gap-10">
              <div className="col-span-3 border-r border-[#111111]/10 pr-8 flex flex-col justify-between">
                <div>
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#525852] mb-4">
                    Product Categories
                  </p>
                  <div className="space-y-1">
                    {productCategories.map((cat) => (
                      <Link
                        key={cat.id}
                        to={`/products?category=${cat.id}`}
                        onClick={() => setOpenMenu(null)}
                        className="group flex items-center justify-between py-2 text-[14.5px] font-medium text-[#111111]/85 hover:text-[#111111]"
                      >
                        <span>{cat.name}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#C51E28] opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0" />
                      </Link>
                    ))}
                  </div>
                </div>
                <Link
                  to="/products"
                  onClick={() => setOpenMenu(null)}
                  className="mt-6 inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.12em] text-[#142D20] hover:text-[#C51E28] transition-colors"
                >
                  View All Products
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="col-span-9 grid grid-cols-5 gap-5">
                {featuredProducts.map((prod) => (
                  <Link
                    key={prod.id}
                    to={`/products/${prod.id}`}
                    onClick={() => setOpenMenu(null)}
                    className="group block"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-[#E4EBDD]">
                      <img
                        src={prod.image}
                        alt={prod.imageAlt}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="mt-2.5 flex items-center justify-between gap-2">
                      <span className="text-[13.5px] font-semibold text-[#111111]">
                        {prod.name.replace('Fresh ', '')}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#C51E28] opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <p className="text-[11.5px] text-[#525852] mt-0.5">{prod.categoryLabel}</p>
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop Global Trade Dropdown */}
      <AnimatePresence>
        {openMenu === 'global' && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={() => setOpenMenu('global')}
            onMouseLeave={() => setOpenMenu(null)}
            className="hidden lg:block absolute left-0 right-0 top-full bg-[#FFFFFF] border-b border-[#111111]/10 shadow-[0_12px_32px_rgba(17,17,17,0.06)]"
          >
            <div className="mx-auto max-w-[1360px] px-10 py-8">
              <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#525852] mb-5">
                Global Trade Capabilities
              </p>
              <div className="grid grid-cols-5 gap-6">
                {globalTradeLinks.map((sub) => (
                  <Link
                    key={sub.label}
                    to={sub.href}
                    onClick={() => setOpenMenu(null)}
                    className="group border-t border-[#111111]/12 pt-4 hover:border-[#C51E28] transition-colors"
                  >
                    <p className="text-[14px] font-semibold text-[#111111] flex items-center justify-between gap-2">
                      {sub.label}
                      <ArrowRight className="w-3.5 h-3.5 text-[#C51E28] opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0" />
                    </p>
                    <p className="mt-1 text-[12px] text-[#525852]">{sub.desc}</p>
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden fixed inset-x-0 top-[70px] bottom-0 bg-[#FFFFFF] overflow-y-auto flex flex-col justify-between px-6 py-8 border-t border-[#111111]/10"
          >
            <nav className="flex flex-col divide-y divide-[#111111]/10" aria-label="Mobile navigation">
              <Link to="/" className={`py-4 text-[20px] font-semibold ${isActive('/') ? 'text-[#C51E28]' : 'text-[#111111]'}`}>
                Home
              </Link>
              <Link to="/about" className={`py-4 text-[20px] font-semibold ${isActive('/about') ? 'text-[#C51E28]' : 'text-[#111111]'}`}>
                Company
              </Link>

              <div className="py-4">
                <button
                  type="button"
                  onClick={() => setMobileExpanded(mobileExpanded === 'products' ? null : 'products')}
                  className="w-full flex items-center justify-between text-[20px] font-semibold text-[#111111]"
                >
                  <span>Products</span>
                  <ChevronDown className={`w-5 h-5 transition-transform ${mobileExpanded === 'products' ? 'rotate-180' : ''}`} />
                </button>
                {mobileExpanded === 'products' && (
                  <div className="pt-4 pl-1 flex flex-col gap-3">
                    {featuredProducts.map((p) => (
                      <Link
                        key={p.id}
                        to={`/products/${p.id}`}
                        className="flex items-center justify-between text-[15px] font-medium text-[#111111]/80"
                      >
                        <span>{p.name.replace('Fresh ', '')}</span>
                        <ArrowRight className="w-4 h-4 text-[#142D20]" />
                      </Link>
                    ))}
                    <Link to="/products" className="pt-1 text-[12.5px] font-bold uppercase tracking-[0.1em] text-[#C51E28]">
                      View All Products →
                    </Link>
                  </div>
                )}
              </div>

              <Link to="/infrastructure" className={`py-4 text-[20px] font-semibold ${isActive('/infrastructure') ? 'text-[#C51E28]' : 'text-[#111111]'}`}>
                Infrastructure
              </Link>

              <div className="py-4">
                <button
                  type="button"
                  onClick={() => setMobileExpanded(mobileExpanded === 'global' ? null : 'global')}
                  className="w-full flex items-center justify-between text-[20px] font-semibold text-[#111111]"
                >
                  <span>Global Trade</span>
                  <ChevronDown className={`w-5 h-5 transition-transform ${mobileExpanded === 'global' ? 'rotate-180' : ''}`} />
                </button>
                {mobileExpanded === 'global' && (
                  <div className="pt-4 pl-1 flex flex-col gap-3">
                    {globalTradeLinks.map((sub) => (
                      <Link key={sub.label} to={sub.href} className="text-[15px] font-medium text-[#111111]/80">
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link to="/locations" className={`py-4 text-[20px] font-semibold ${isActive('/locations') ? 'text-[#C51E28]' : 'text-[#111111]'}`}>
                Contact
              </Link>
            </nav>

            <div className="pt-8 space-y-3">
              <Link
                to="/quote"
                className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#142D20] px-6 py-3.5 text-[14.5px] font-semibold text-white"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/login"
                className="w-full inline-flex items-center justify-center gap-2 rounded-md border border-[#142D20]/25 px-6 py-3 text-[14px] font-semibold text-[#142D20]"
              >
                <span>Admin Login</span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
