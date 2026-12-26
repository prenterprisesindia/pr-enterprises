import React, { useState, useEffect, useRef } from 'react';
import {
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  Mail,
  Phone,
  MapPin,
} from 'lucide-react';
import {
  siteConfig,
  navLinks,
  exportDropdownLinks,
  featuredProducts,
  productCategories,
} from '../data/siteData';
import {
  PRLogo,
  GrapesIcon,
  PomegranateIcon,
  OnionIcon,
  TurmericIcon,
  ChilliIcon,
  AllProductsIcon,
} from './AgriculturalIcons';
import { Link, useRouter } from '../lib/router';

const productIconMap: Record<string, React.ReactNode> = {
  grapes: <GrapesIcon className="w-5 h-5" />,
  pomegranates: <PomegranateIcon className="w-5 h-5" />,
  onions: <OnionIcon className="w-5 h-5" />,
  turmeric: <TurmericIcon className="w-5 h-5" />,
  chillies: <ChilliIcon className="w-5 h-5" />,
};

export const Header: React.FC = () => {
  const { path, navigate } = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<'mega' | 'export' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState<'products' | 'export' | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [path]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  const isActive = (href: string) => {
    if (href === '/') return path === '/';
    return path === href || path.startsWith(`${href}/`);
  };

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 w-full transition-shadow duration-300 ${
        isScrolled ? 'shadow-md shadow-[#18231A]/8' : ''
      }`}
    >
      {/* Top Utility Bar */}
      <div className="bg-[#E4EDCE] border-b border-[#31552C]/10 text-[#31552C]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between text-[12px] font-medium">
          <div className="flex items-center gap-2 truncate">
            <MapPin className="w-3.5 h-3.5 text-[#789B42] shrink-0" />
            <span className="truncate">{siteConfig.tagline}</span>
          </div>
          <div className="hidden sm:flex items-center gap-5">
            {siteConfig.phone && (
              <a
                href={`tel:${siteConfig.phone}`}
                className="inline-flex items-center gap-1.5 hover:text-[#18231A] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#789B42]" />
                {siteConfig.phone}
              </a>
            )}
            {siteConfig.email && (
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-center gap-1.5 hover:text-[#18231A] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#789B42]" />
                {siteConfig.email}
              </a>
            )}
            <Link
              to="/faq"
              className="hover:text-[#18231A] transition-colors"
            >
              FAQ
            </Link>
            <Link
              to="/quote"
              className="inline-flex items-center gap-1 text-[#31552C] hover:text-[#18231A] transition-colors font-semibold"
            >
              <span>B2B Enquiries</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="bg-[#F4F3E5]/95 backdrop-blur-md border-b border-[#31552C]/10">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="group shrink-0" aria-label="PR Enterprises Home">
            <PRLogo variant="dark" />
          </Link>

          {/* Desktop Center Nav */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {navLinks.map((item) => {
              const active = isActive(item.href);
              if (item.hasMega) {
                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setOpenMenu('mega')}
                    onMouseLeave={() => setOpenMenu(null)}
                  >
                    <button
                      type="button"
                      onClick={() => navigate('/products')}
                      aria-expanded={openMenu === 'mega'}
                      className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-md text-[14.5px] font-medium transition-colors cursor-pointer ${
                        active || openMenu === 'mega'
                          ? 'text-[#31552C] bg-[#E4EDCE]/80 font-semibold'
                          : 'text-[#18231A] hover:text-[#31552C] hover:bg-[#E4EDCE]/45'
                      }`}
                    >
                      {item.label}
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          openMenu === 'mega' ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>
                );
              }

              if (item.hasDropdown) {
                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setOpenMenu('export')}
                    onMouseLeave={() => setOpenMenu(null)}
                  >
                    <button
                      type="button"
                      onClick={() => navigate('/export-solutions')}
                      aria-expanded={openMenu === 'export'}
                      className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-md text-[14.5px] font-medium transition-colors cursor-pointer ${
                        active || openMenu === 'export'
                          ? 'text-[#31552C] bg-[#E4EDCE]/80 font-semibold'
                          : 'text-[#18231A] hover:text-[#31552C] hover:bg-[#E4EDCE]/45'
                      }`}
                    >
                      {item.label}
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          openMenu === 'export' ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {openMenu === 'export' && (
                      <div className="absolute left-0 top-full pt-2 w-60 z-50">
                        <div className="rounded-lg bg-white border border-[#31552C]/12 shadow-xl shadow-[#18231A]/10 py-2">
                          {exportDropdownLinks.map((sub) => (
                            <Link
                              key={sub.label}
                              to={sub.href}
                              onClick={() => setOpenMenu(null)}
                              className="flex items-center justify-between px-4 py-2.5 text-[14px] text-[#18231A] hover:bg-[#E4EDCE]/50 hover:text-[#31552C] transition-colors"
                            >
                              <span>{sub.label}</span>
                              <ArrowRight className="w-3.5 h-3.5 opacity-40" />
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.label}
                  to={item.href}
                  className={`px-3.5 py-2 rounded-md text-[14.5px] font-medium transition-colors ${
                    active
                      ? 'text-[#31552C] bg-[#E4EDCE]/80 font-semibold'
                      : 'text-[#18231A] hover:text-[#31552C] hover:bg-[#E4EDCE]/45'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right CTA + Mobile Trigger */}
          <div className="flex items-center gap-3">
            <Link
              to="/quote"
              className="hidden sm:inline-flex items-center gap-2 rounded-md bg-[#31552C] px-5 py-2.5 text-[14px] font-semibold text-[#F4F3E5] hover:bg-[#213b1e] transition-colors shadow-sm"
            >
              Request a Quote
              <ArrowRight className="w-4 h-4" />
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#31552C]/15 text-[#18231A] hover:bg-[#E4EDCE]/60 transition-colors"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Desktop Product Mega Menu */}
        {openMenu === 'mega' && (
          <div
            className="hidden lg:block absolute left-0 right-0 top-full bg-white border-b border-[#31552C]/12 shadow-2xl shadow-[#18231A]/10"
            onMouseEnter={() => setOpenMenu('mega')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <div className="mx-auto max-w-[1360px] px-8 py-8 grid grid-cols-12 gap-8">
              <div className="col-span-3 border-r border-[#31552C]/10 pr-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#789B42] mb-4">
                  Product Categories
                </p>
                <div className="flex flex-col gap-1">
                  {productCategories.map((cat) => (
                    <Link
                      key={cat.id}
                      to={`/products?category=${cat.id}`}
                      onClick={() => setOpenMenu(null)}
                      className="flex items-center justify-between px-3 py-2.5 rounded-md hover:bg-[#E4EDCE]/60 text-[14.5px] font-medium text-[#18231A] hover:text-[#31552C] transition-colors"
                    >
                      <span>{cat.name}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#789B42]" />
                    </Link>
                  ))}
                  <Link
                    to="/products"
                    onClick={() => setOpenMenu(null)}
                    className="mt-2 flex items-center gap-2.5 px-3 py-2.5 rounded-md bg-[#F4F3E5] text-[14px] font-semibold text-[#31552C] hover:bg-[#E4EDCE] transition-colors"
                  >
                    <AllProductsIcon className="w-4 h-4" />
                    View All 5 Products
                  </Link>
                </div>
              </div>

              <div className="col-span-9">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#789B42] mb-4">
                  Our 5 Core Export Products
                </p>
                <div className="grid grid-cols-5 gap-4">
                  {featuredProducts.map((prod) => (
                    <Link
                      key={prod.id}
                      to={`/products/${prod.id}`}
                      onClick={() => setOpenMenu(null)}
                      className="group rounded-lg border border-[#31552C]/10 bg-[#F4F3E5]/40 hover:bg-[#E4EDCE]/50 hover:border-[#789B42]/40 transition-all overflow-hidden"
                    >
                      <div className="aspect-[4/3] overflow-hidden bg-[#E4EDCE]">
                        <img
                          src={prod.image}
                          alt={prod.imageAlt}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                      </div>
                      <div className="p-3">
                        <div className="flex items-center gap-1.5 text-[#31552C] mb-1">
                          {productIconMap[prod.id]}
                          <span className="font-display font-semibold text-[13.5px] text-[#18231A]">
                            {prod.name.replace('Fresh ', '')}
                          </span>
                        </div>
                        <p className="text-[11.5px] text-[#60695D]">{prod.categoryLabel}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#F4F3E5] border-b border-[#31552C]/15 max-h-[calc(100vh-108px)] overflow-y-auto shadow-xl">
          <nav className="px-5 py-6 flex flex-col gap-1" aria-label="Mobile navigation">
            <Link to="/" className="py-3 text-[16px] font-medium border-b border-[#31552C]/10">
              Home
            </Link>
            <Link to="/about" className="py-3 text-[16px] font-medium border-b border-[#31552C]/10">
              About Us
            </Link>

            <div className="border-b border-[#31552C]/10">
              <button
                type="button"
                onClick={() => setMobileSubmenu(mobileSubmenu === 'products' ? null : 'products')}
                className="w-full py-3 flex items-center justify-between text-[16px] font-medium"
              >
                <span>Our Products</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    mobileSubmenu === 'products' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileSubmenu === 'products' && (
                <div className="pb-3 pl-3 flex flex-col gap-2">
                  <Link to="/products" className="py-1.5 text-[14.5px] font-semibold text-[#31552C]">
                    All 5 Products
                  </Link>
                  <div className="pt-1 flex flex-wrap gap-2">
                    {featuredProducts.map((p) => (
                      <Link
                        key={p.id}
                        to={`/products/${p.id}`}
                        className="px-3 py-1 rounded bg-[#E4EDCE] text-[13px] font-medium text-[#18231A]"
                      >
                        {p.name.replace('Fresh ', '')}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link to="/infrastructure" className="py-3 text-[16px] font-medium border-b border-[#31552C]/10">
              Infrastructure
            </Link>
            <Link to="/export-solutions" className="py-3 text-[16px] font-medium border-b border-[#31552C]/10">
              Export Solutions
            </Link>
            <Link to="/gallery" className="py-3 text-[16px] font-medium border-b border-[#31552C]/10">
              Gallery
            </Link>
            <Link to="/locations" className="py-3 text-[16px] font-medium border-b border-[#31552C]/10">
              Contact &amp; Locations
            </Link>
            <Link to="/faq" className="py-3 text-[16px] font-medium border-b border-[#31552C]/10">
              FAQ
            </Link>

            <Link
              to="/quote"
              className="mt-4 inline-flex items-center justify-center gap-2 rounded-md bg-[#31552C] px-5 py-3 text-[15px] font-semibold text-[#F4F3E5]"
            >
              Request a Quote
              <ArrowRight className="w-4 h-4" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};
