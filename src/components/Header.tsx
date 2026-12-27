import React, { useState, useEffect, useRef } from 'react';
import {
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  Sprout,
} from 'lucide-react';
import {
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
  grapes: <GrapesIcon className="w-4 h-4" />,
  pomegranates: <PomegranateIcon className="w-4 h-4" />,
  onions: <OnionIcon className="w-4 h-4" />,
  turmeric: <TurmericIcon className="w-4 h-4" />,
  chillies: <ChilliIcon className="w-4 h-4" />,
};

const mockupNavLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Products', href: '/products', hasMega: true },
  { label: 'Infrastructure', href: '/infrastructure' },
  { label: 'Export', href: '/export-solutions' },
  { label: 'Contact', href: '/locations' },
];

export const Header: React.FC = () => {
  const { path, navigate } = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<'mega' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState<boolean>(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16);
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
      className={`sticky top-0 z-50 w-full transition-shadow duration-200 ${
        isScrolled ? 'shadow-md shadow-[#172716]/10' : ''
      }`}
    >
      {/* Top Deep Forest Green Utility Bar */}
      <div className="bg-[#1E3F1C] text-[#F4F3E5]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4 text-[12px] font-medium">
          <div className="flex items-center gap-2 min-w-0">
            <Sprout className="w-3.5 h-3.5 text-[#A9D16D] shrink-0" />
            <span className="truncate">India&apos;s Agricultural Products &amp; Spices Exporter</span>
          </div>
          <div className="flex items-center gap-3 text-[#E4EDCE]/90 shrink-0">
            <Link to="/faq" className="hover:text-white transition-colors">
              FAQ
            </Link>
            <span className="opacity-40">|</span>
            <Link to="/locations" className="hover:text-white transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>

      {/* Main White Navigation Bar */}
      <div className="bg-white border-b border-[#1E3F1C]/10">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
          {/* Official PR Logo + Serif Wordmark */}
          <Link to="/" className="group shrink-0" aria-label="PR Enterprises Home">
            <PRLogo variant="dark" />
          </Link>

          {/* Center-Right Desktop Nav */}
          <div className="hidden lg:flex items-center gap-7">
            <nav className="flex items-center gap-6" aria-label="Main navigation">
              {mockupNavLinks.map((item) => {
                const active = isActive(item.href);
                if (item.hasMega) {
                  return (
                    <div
                      key={item.label}
                      className="relative py-2"
                      onMouseEnter={() => setOpenMenu('mega')}
                      onMouseLeave={() => setOpenMenu(null)}
                    >
                      <button
                        type="button"
                        onClick={() => navigate('/products')}
                        aria-expanded={openMenu === 'mega'}
                        className={`inline-flex items-center gap-1 text-[14.5px] font-medium transition-colors cursor-pointer relative pb-1 ${
                          active || openMenu === 'mega'
                            ? 'text-[#1E3F1C] font-semibold'
                            : 'text-[#172716] hover:text-[#1E3F1C]'
                        }`}
                      >
                        {item.label}
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${
                            openMenu === 'mega' ? 'rotate-180' : ''
                          }`}
                        />
                        {active && (
                          <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#5F8C32] rounded-full" />
                        )}
                      </button>
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.label}
                    to={item.href}
                    className={`relative pb-1 text-[14.5px] font-medium transition-colors ${
                      active
                        ? 'text-[#1E3F1C] font-semibold'
                        : 'text-[#172716] hover:text-[#1E3F1C]'
                    }`}
                  >
                    {item.label}
                    {active && (
                      <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#5F8C32] rounded-full" />
                    )}
                  </Link>
                );
              })}
            </nav>

            <Link
              to="/quote"
              className="inline-flex items-center gap-2 rounded-md bg-[#1E3F1C] px-5 py-2.5 text-[13.5px] font-semibold text-white hover:bg-[#152e14] transition-colors shadow-xs"
            >
              Request a Quote
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <div className="flex lg:hidden items-center gap-2.5">
            <Link
              to="/quote"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-md bg-[#1E3F1C] px-4 py-2 text-[13px] font-semibold text-white"
            >
              Quote
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#1E3F1C]/15 text-[#172716] hover:bg-[#E1EFC8]/60 transition-colors"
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
            className="hidden lg:block absolute left-0 right-0 top-full bg-white border-b border-[#1E3F1C]/12 shadow-xl shadow-[#172716]/10"
            onMouseEnter={() => setOpenMenu('mega')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <div className="mx-auto max-w-[1320px] px-8 py-7 grid grid-cols-12 gap-8">
              <div className="col-span-3 border-r border-[#1E3F1C]/10 pr-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5F8C32] mb-3">
                  Categories
                </p>
                <div className="flex flex-col gap-1">
                  {productCategories.map((cat) => (
                    <Link
                      key={cat.id}
                      to={`/products?category=${cat.id}`}
                      onClick={() => setOpenMenu(null)}
                      className="flex items-center justify-between px-3 py-2 rounded-md hover:bg-[#E1EFC8]/60 text-[14px] font-medium text-[#172716] transition-colors"
                    >
                      <span>{cat.name}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#5F8C32]" />
                    </Link>
                  ))}
                  <Link
                    to="/products"
                    onClick={() => setOpenMenu(null)}
                    className="mt-2 flex items-center gap-2 px-3 py-2 rounded-md bg-[#F7F6ED] text-[13.5px] font-semibold text-[#1E3F1C] hover:bg-[#E1EFC8] transition-colors"
                  >
                    <AllProductsIcon className="w-4 h-4" />
                    View All Products
                  </Link>
                </div>
              </div>

              <div className="col-span-9">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5F8C32] mb-3">
                  Our 5 Export Products
                </p>
                <div className="grid grid-cols-5 gap-3.5">
                  {featuredProducts.map((prod) => (
                    <Link
                      key={prod.id}
                      to={`/products/${prod.id}`}
                      onClick={() => setOpenMenu(null)}
                      className="group rounded-lg border border-[#1E3F1C]/10 bg-[#F7F6ED]/50 hover:border-[#5F8C32]/50 transition-all overflow-hidden"
                    >
                      <div className="aspect-square overflow-hidden bg-[#CDE0AA]">
                        <img
                          src={prod.image}
                          alt={prod.imageAlt}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                      </div>
                      <div className="p-2.5 bg-white flex items-center justify-between gap-1">
                        <span className="inline-flex items-center gap-1 text-[#1E3F1C]">
                          {productIconMap[prod.id]}
                          <span className="font-display font-bold text-[12.5px] text-[#172716]">
                            {prod.name.replace('Fresh ', '')}
                          </span>
                        </span>
                        <ArrowRight className="w-3 h-3 text-[#5F8C32]" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-[#1E3F1C]/15 max-h-[calc(100vh-108px)] overflow-y-auto shadow-xl">
          <nav className="px-5 py-5 flex flex-col gap-1" aria-label="Mobile navigation">
            <Link to="/" className="py-3 text-[15.5px] font-medium border-b border-[#1E3F1C]/10">
              Home
            </Link>
            <Link to="/about" className="py-3 text-[15.5px] font-medium border-b border-[#1E3F1C]/10">
              About Us
            </Link>
            <div className="border-b border-[#1E3F1C]/10">
              <button
                type="button"
                onClick={() => setMobileSubmenu(!mobileSubmenu)}
                className="w-full py-3 flex items-center justify-between text-[15.5px] font-medium"
              >
                <span>Products</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${mobileSubmenu ? 'rotate-180' : ''}`} />
              </button>
              {mobileSubmenu && (
                <div className="pb-3 pl-3 flex flex-wrap gap-2">
                  <Link to="/products" className="px-3 py-1.5 rounded bg-[#1E3F1C] text-white text-[13px] font-semibold">
                    All 5 Products
                  </Link>
                  {featuredProducts.map((p) => (
                    <Link
                      key={p.id}
                      to={`/products/${p.id}`}
                      className="px-3 py-1.5 rounded bg-[#E1EFC8] text-[13px] font-medium text-[#172716]"
                    >
                      {p.name.replace('Fresh ', '')}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <Link to="/infrastructure" className="py-3 text-[15.5px] font-medium border-b border-[#1E3F1C]/10">
              Infrastructure
            </Link>
            <Link to="/export-solutions" className="py-3 text-[15.5px] font-medium border-b border-[#1E3F1C]/10">
              Export
            </Link>
            <Link to="/gallery" className="py-3 text-[15.5px] font-medium border-b border-[#1E3F1C]/10">
              Gallery
            </Link>
            <Link to="/faq" className="py-3 text-[15.5px] font-medium border-b border-[#1E3F1C]/10">
              FAQ
            </Link>
            <Link to="/locations" className="py-3 text-[15.5px] font-medium border-b border-[#1E3F1C]/10">
              Contact
            </Link>
            <Link
              to="/quote"
              className="mt-4 inline-flex items-center justify-center gap-2 rounded-md bg-[#1E3F1C] px-5 py-3 text-[14.5px] font-semibold text-white"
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
