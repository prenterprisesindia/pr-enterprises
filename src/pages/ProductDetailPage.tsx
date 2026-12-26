import React from 'react';
import { ArrowRight, ArrowLeft, ShieldCheck, Package, Globe2, MapPin } from 'lucide-react';
import { featuredProducts, ProductItem } from '../data/siteData';
import { Link } from '../lib/router';
import { PageBanner } from '../components/PageBanner';

interface ProductDetailPageProps {
  product: ProductItem;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ product }) => {
  const related = featuredProducts.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <>
      <PageBanner
        eyebrow={product.categoryLabel}
        title={product.name}
        description={product.description}
        image={product.image}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Our Products', to: '/products' },
          { label: product.name },
        ]}
      />

      <section className="bg-botanical-cream py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#31552C] hover:text-[#789B42] mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to All 5 Products
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Image */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#31552C]/12 shadow-lg bg-white">
                <img
                  src={product.image}
                  alt={product.imageAlt}
                  className="w-full h-[360px] sm:h-[460px] object-cover"
                />
              </div>
            </div>

            {/* Specification Summary */}
            <div className="lg:col-span-6">
              <span className="inline-block rounded-md bg-[#E4EDCE] px-3 py-1 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#31552C]">
                {product.categoryLabel} · Origin: {product.origin}
              </span>
              <h2 className="mt-4 font-display text-[32px] sm:text-[38px] font-bold text-[#18231A] leading-tight">
                Commercial Export Overview
              </h2>
              <p className="mt-4 text-[16px] leading-relaxed text-[#60695D]">
                {product.description} Specifications, varieties, grading, packaging formats, and
                minimum order quantities are confirmed directly against each commercial buyer
                enquiry.
              </p>

              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl bg-white border border-[#31552C]/12 p-4 flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#789B42] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#789B42]">
                      Origin Hubs
                    </p>
                    <p className="text-[14px] font-semibold text-[#18231A] mt-0.5">
                      Maharashtra, India
                    </p>
                  </div>
                </div>
                <div className="rounded-xl bg-white border border-[#31552C]/12 p-4 flex items-start gap-3">
                  <Package className="w-5 h-5 text-[#789B42] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#789B42]">
                      Product Form
                    </p>
                    <p className="text-[14px] font-semibold text-[#18231A] mt-0.5">
                      {product.formsNote}
                    </p>
                  </div>
                </div>
                <div className="rounded-xl bg-white border border-[#31552C]/12 p-4 flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-[#789B42] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#789B42]">
                      Quality &amp; Grading
                    </p>
                    <p className="text-[14px] font-semibold text-[#18231A] mt-0.5">
                      Aligned to buyer specifications
                    </p>
                  </div>
                </div>
                <div className="rounded-xl bg-white border border-[#31552C]/12 p-4 flex items-start gap-3">
                  <Globe2 className="w-5 h-5 text-[#789B42] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#789B42]">
                      Trade Supply
                    </p>
                    <p className="text-[14px] font-semibold text-[#18231A] mt-0.5">
                      Domestic &amp; International B2B
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <Link
                  to={`/quote?product=${encodeURIComponent(product.name)}`}
                  className="inline-flex items-center gap-2 rounded-md bg-[#31552C] px-7 py-3.5 text-[15px] font-semibold text-[#F4F3E5] hover:bg-[#213b1e] transition-colors"
                >
                  Request Quote for {product.name}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/faq"
                  className="inline-flex items-center gap-2 rounded-md border border-[#31552C]/25 bg-white px-6 py-3.5 text-[15px] font-semibold text-[#31552C] hover:bg-[#E4EDCE] transition-colors"
                >
                  View Product FAQs
                </Link>
              </div>
            </div>
          </div>

          {/* Related Products */}
          <div className="mt-20 pt-14 border-t border-[#31552C]/12">
            <h3 className="font-display text-[26px] font-bold text-[#18231A] mb-7">
              Other Products in Our Portfolio
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {related.map((item) => (
                <Link
                  key={item.id}
                  to={`/products/${item.id}`}
                  className="group rounded-xl overflow-hidden bg-white border border-[#31552C]/10 hover:border-[#789B42]/50 transition-all shadow-sm"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-[#E4EDCE]">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5 flex items-center justify-between">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#789B42]">
                        {item.categoryLabel}
                      </p>
                      <p className="font-display text-[18px] font-bold text-[#18231A] mt-0.5">
                        {item.name}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#31552C] transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
