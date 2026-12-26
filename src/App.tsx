import React, { useState, useEffect } from 'react';
import { ArrowRight, CheckCircle2, Globe2, MessageSquare, Handshake, Compass, Layers } from 'lucide-react';
import { Header } from './components/Header';
import { SiteFooter } from './components/SiteFooter';
import { PageBanner } from './components/PageBanner';
import { HomepageSections } from './components/HomepageSections';
import { GalleryAndLocations } from './components/GalleryAndLocations';
import { EnquiryAndFooter } from './components/EnquiryAndFooter';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { HomePage } from './pages/HomePage';
import { useRouter, Link } from './lib/router';
import {
  featuredProducts,
  images,
  whyChoosePoints,
  businessLocations,
} from './data/siteData';

const whyIcons: Record<string, React.ReactNode> = {
  selection: <CheckCircle2 className="w-6 h-6" />,
  portfolio: <Layers className="w-6 h-6" />,
  buyer: <Compass className="w-6 h-6" />,
  coordination: <Globe2 className="w-6 h-6" />,
  transparency: <MessageSquare className="w-6 h-6" />,
  relationships: <Handshake className="w-6 h-6" />,
};

const AboutPage: React.FC = () => (
  <>
    <PageBanner
      eyebrow="About PR Enterprises"
      title="Connecting Indian Agriculture with Global Business."
      description="Commercial B2B agricultural export company focused strictly on Grapes, Pomegranates, Onions, Turmeric, and Chillies from India."
      image={images.aboutFarm}
      breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}
    />
    <section className="bg-botanical-cream py-20">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {whyChoosePoints.map((item) => (
            <div key={item.id} className="rounded-xl bg-white border border-[#31552C]/10 p-6 flex items-start gap-4">
              <span className="h-12 w-12 rounded-xl bg-[#E4EDCE] text-[#31552C] flex items-center justify-center shrink-0">
                {whyIcons[item.id]}
              </span>
              <div>
                <h3 className="font-display text-[18px] font-bold text-[#18231A]">{item.title}</h3>
                <p className="mt-2 text-[14.5px] text-[#60695D] leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-14 rounded-xl bg-[#31552C] text-[#F4F3E5] p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <p className="text-[12px] uppercase tracking-[0.14em] text-[#E9A044] font-semibold">
              Regional Network
            </p>
            <h3 className="font-display text-[24px] font-bold text-white mt-1">
              {businessLocations.map((l) => l.city).join(' · ')} &amp; more across Maharashtra
            </h3>
          </div>
          <Link
            to="/locations"
            className="inline-flex items-center gap-2 rounded-md bg-[#E9A044] px-6 py-3 text-[14.5px] font-semibold text-[#18231A] hover:bg-[#dfa042] shrink-0"
          >
            Explore Locations <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  </>
);

export function App() {
  const { path, search, navigate } = useRouter();
  const [selectedFilter, setSelectedFilter] = useState<string>('all');

  const params = new URLSearchParams(search);
  const categoryParam = params.get('category');
  const productParam = params.get('product') || '';

  useEffect(() => {
    if (path === '/products') {
      setSelectedFilter(categoryParam || 'all');
    }
  }, [path, categoryParam]);

  const handleEnquireProduct = (productName: string) => {
    navigate(`/quote?product=${encodeURIComponent(productName)}`);
  };

  const productDetailMatch = path.match(/^\/products\/([^/]+)\/?$/);
  const matchedProduct = productDetailMatch
    ? featuredProducts.find((p) => p.id === productDetailMatch[1])
    : undefined;

  let content: React.ReactNode;

  if (path === '/') {
    content = <HomePage />;
  } else if (path === '/about') {
    content = <AboutPage />;
  } else if (matchedProduct) {
    content = <ProductDetailPage product={matchedProduct} />;
  } else if (path === '/products') {
    content = (
      <>
        <PageBanner
          eyebrow="Commercial Catalogue"
          title="Our 5 Core Export Products."
          description="Grapes, Pomegranates, Onions, Turmeric, and Chillies — carefully selected from India for international and domestic B2B supply."
          image={images.heroVineyard}
          breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Our Products' }]}
        />
        <HomepageSections
          selectedFilter={selectedFilter}
          onSelectFilter={setSelectedFilter}
          onEnquireProduct={handleEnquireProduct}
          onlySections={['products']}
        />
      </>
    );
  } else if (path === '/infrastructure') {
    content = (
      <>
        <PageBanner
          eyebrow="Operational Readiness"
          title="Infrastructure That Supports Quality."
          description="Sorting, grading, packaging, warehouse storage, and dispatch coordination framework supporting commercial export trade."
          image={images.warehousePallets}
          breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Infrastructure' }]}
        />
        <HomepageSections
          selectedFilter={selectedFilter}
          onSelectFilter={setSelectedFilter}
          onEnquireProduct={handleEnquireProduct}
          onlySections={['infrastructure', 'packaging']}
        />
      </>
    );
  } else if (path === '/export-solutions') {
    content = (
      <>
        <PageBanner
          eyebrow="Export Solutions"
          title="From Indian Origins to Your Destination."
          description="End-to-end export workflow, quality standards, packaging coordination, and international buyer support."
          image={images.bannerFarmland}
          breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Export Solutions' }]}
        />
        <HomepageSections
          selectedFilter={selectedFilter}
          onSelectFilter={setSelectedFilter}
          onEnquireProduct={handleEnquireProduct}
          onlySections={['process', 'quality', 'packaging', 'global-markets']}
        />
      </>
    );
  } else if (path === '/gallery') {
    content = (
      <>
        <PageBanner
          eyebrow="Visual Archive"
          title="Inside Our Agricultural World."
          description="Browse representative photography across our 5 core agricultural products, operations, and logistics."
          image={images.heroSpices}
          breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Gallery' }]}
        />
        <GalleryAndLocations onlySections={['gallery']} />
      </>
    );
  } else if (path === '/locations' || path === '/contact') {
    content = (
      <>
        <PageBanner
          eyebrow="Regional Presence"
          title="Find Us. Connect With Us."
          description="Explore PR Enterprises hubs in Nashik, Sangli, Manmad, and additional locations across Maharashtra, India."
          image={images.aboutFarm}
          breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Locations & Contact' }]}
        />
        <GalleryAndLocations onlySections={['locations']} />
      </>
    );
  } else if (path === '/faq') {
    content = (
      <>
        <PageBanner
          eyebrow="Buyer Guidance"
          title="Frequently Asked Questions."
          description="Search and filter answers about our 5 products, packaging, quotations, documentation, and export coordination."
          image={images.heroOnions}
          breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'FAQ' }]}
        />
        <GalleryAndLocations onlySections={['faq']} />
      </>
    );
  } else if (path === '/quote') {
    content = (
      <>
        <PageBanner
          eyebrow="Commercial Desk"
          title="Request a B2B Quotation."
          description="Select from our 5 core agricultural products, pick your estimated quantity, and submit your enquiry in two simple steps."
          image={images.heroVineyard}
          breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Request a Quote' }]}
        />
        <EnquiryAndFooter prefilledProduct={productParam} hideFooter />
      </>
    );
  } else {
    content = <HomePage />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F3E5] text-[#18231A]">
      <Header />
      <main className="flex-1">{content}</main>
      <SiteFooter />
    </div>
  );
}

export default App;
