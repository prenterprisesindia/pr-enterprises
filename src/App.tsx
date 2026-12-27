import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Header } from './components/Header';
import { SiteFooter } from './components/SiteFooter';
import { PageBanner } from './components/PageBanner';
import { GalleryAndLocations } from './components/GalleryAndLocations';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { InfrastructurePage } from './pages/InfrastructurePage';
import { AboutPage } from './pages/AboutPage';
import { LocationsPage } from './pages/LocationsPage';
import { QuotePage } from './pages/QuotePage';
import { ProductsPage } from './pages/ProductsPage';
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
import { useRouter } from './lib/router';
import {
  featuredProducts,
  images,
} from './data/siteData';

export function App() {
  const { path, search } = useRouter();
  const [selectedFilter, setSelectedFilter] = useState<string>('all');

  const params = new URLSearchParams(search);
  const categoryParam = params.get('category');
  const productParam = params.get('product') || '';

  useEffect(() => {
    if (path === '/products') {
      setSelectedFilter(categoryParam || 'all');
    }
  }, [path, categoryParam]);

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
      <ProductsPage
        selectedFilter={selectedFilter}
        onSelectFilter={setSelectedFilter}
      />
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
    content = <LocationsPage />;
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
    content = <QuotePage prefilledProduct={productParam} />;
  } else if (path === '/privacy-policy') {
    content = <PrivacyPolicyPage />;
  } else if (path === '/terms-conditions') {
    content = <TermsConditionsPage />;
  } else if (path === '/admin' || path === '/login') {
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
