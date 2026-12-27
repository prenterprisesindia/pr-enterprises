import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Globe2, MessageSquare, Handshake, Compass, Layers } from 'lucide-react';
import { Header } from './components/Header';
import { SiteFooter } from './components/SiteFooter';
import { PageBanner } from './components/PageBanner';
import { HomepageSections } from './components/HomepageSections';
import { GalleryAndLocations } from './components/GalleryAndLocations';
import { EnquiryAndFooter } from './components/EnquiryAndFooter';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { InfrastructurePage } from './pages/InfrastructurePage';
import { AdminPage } from './pages/AdminPage';
import {
  QualityPage,
  PackagingPage,
  LogisticsPage,
  GlobalMarketsPage,
  ExportProcessPage,
  ContactPage,
  PrivacyPolicyPage,
  TermsConditionsPage,
} from './pages/ExportPages';
import { HomePage } from './pages/HomePage';
import { useRouter, Link } from './lib/router';
import {
  featuredProducts,
  images,
  whyChoosePoints,
  businessLocations,
} from './data/siteData';

const whyIcons: Record<string, React.ReactNode> = {
  selection: <CheckCircle2 className="w-5 h-5" />,
  portfolio: <Layers className="w-5 h-5" />,
  buyer: <Compass className="w-5 h-5" />,
  coordination: <Globe2 className="w-5 h-5" />,
  transparency: <MessageSquare className="w-5 h-5" />,
  relationships: <Handshake className="w-5 h-5" />,
};

const AboutPage: React.FC = () => (
  <div className="bg-[#FFFFFF] text-[#111111]">
    <section className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10 pt-16 pb-16 border-b border-[#111111]/10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6">
          <p className="eyebrow mb-3">About PR Enterprises</p>
          <h1 className="font-display text-[40px] sm:text-[54px] font-bold leading-[1.04] tracking-[-0.03em]">
            Indian Origins.
            <br />
            Global Outlook.
          </h1>
          <p className="mt-5 text-[16.5px] leading-relaxed text-[#525852] max-w-[520px]">
            PR Enterprises connects international and domestic buyers with India&apos;s
            agricultural products, including grapes, pomegranates, onions, turmeric and chillies.
          </p>
        </div>
        <div className="lg:col-span-6">
          <img
            src="/images/hero-vineyard.jpg"
            alt="Sunlit Indian grape vineyard"
            className="w-full h-[360px] object-cover"
          />
        </div>
      </div>
    </section>

    <section className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10 py-18">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
        {whyChoosePoints.map((item) => (
          <div key={item.id} className="border-t border-[#111111]/15 pt-6">
            <span className="inline-flex h-10 w-10 rounded-md bg-[#E4EBDD] text-[#142D20] items-center justify-center mb-4">
              {whyIcons[item.id]}
            </span>
            <h2 className="font-display text-[19px] font-bold text-[#111111]">{item.title}</h2>
            <p className="mt-2 text-[14.5px] text-[#525852] leading-relaxed">{item.description}</p>
          </div>
        ))}
      </div>
    </section>

    <section className="bg-[#142D20] text-white py-14">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <p className="text-[11px] uppercase tracking-[0.16em] text-[#E4EBDD]/75 font-bold">
            Regional Network
          </p>
          <h2 className="font-display text-[26px] font-bold text-white mt-1">
            {businessLocations.map((l) => l.city).join(' · ')} &amp; more across Maharashtra
          </h2>
        </div>
        <Link
          to="/locations"
          className="inline-flex items-center gap-2 rounded-md bg-white px-6 py-3 text-[14px] font-semibold text-[#142D20] hover:bg-[#E4EBDD] transition-colors shrink-0"
        >
          <span>Explore Locations</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  </div>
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
          eyebrow="Export Portfolio"
          title="All Five Core Products."
          description="Grapes, Pomegranates, Red Onions, Turmeric, and Green Chillies — sourced from India for international and domestic B2B supply."
          image={images.heroVineyard}
          breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Products' }]}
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
    content = <InfrastructurePage />;
  } else if (path === '/quality') {
    content = <QualityPage />;
  } else if (path === '/packaging') {
    content = <PackagingPage />;
  } else if (path === '/logistics') {
    content = <LogisticsPage />;
  } else if (path === '/global-markets') {
    content = <GlobalMarketsPage />;
  } else if (path === '/export-solutions') {
    content = <ExportProcessPage />;
  } else if (path === '/gallery') {
    content = (
      <>
        <PageBanner
          eyebrow="Visual Archive"
          title="Inside Our Agricultural World."
          description="Visual showcase across our five core agricultural products and export operations."
          image={images.heroSpices}
          breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Gallery' }]}
        />
        <GalleryAndLocations onlySections={['gallery']} />
      </>
    );
  } else if (path === '/locations') {
    content = (
      <>
        <PageBanner
          eyebrow="Business Locations"
          title="Find Us. Connect With Us."
          description="Explore PR Enterprises hubs in Nashik, Sangli, Manmad, and additional locations across Maharashtra, India."
          image={images.aboutFarm}
          breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Locations' }]}
        />
        <GalleryAndLocations onlySections={['locations']} />
      </>
    );
  } else if (path === '/contact') {
    content = <ContactPage />;
  } else if (path === '/faq') {
    content = (
      <>
        <PageBanner
          eyebrow="Buyer Guidance"
          title="Frequently Asked Questions."
          description="Search and filter answers about our products, MOQ, packaging, quality, shipping, and quotations."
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
          description="Select from our five core agricultural products, choose estimated volume, and submit your enquiry."
          image={images.heroVineyard}
          breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Request a Quote' }]}
        />
        <EnquiryAndFooter prefilledProduct={productParam} hideFooter />
      </>
    );
  } else if (path === '/privacy-policy') {
    content = <PrivacyPolicyPage />;
  } else if (path === '/terms-conditions') {
    content = <TermsConditionsPage />;
  } else if (path === '/admin') {
    content = <AdminPage />;
  } else {
    content = <HomePage />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#111111]">
      <Header />
      <main className="flex-1">
        <motion.div
          key={path}
          initial={{ opacity: 0.85 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
        >
          {content}
        </motion.div>
      </main>
      <SiteFooter />
    </div>
  );
}

export default App;
