import React from 'react';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { featuredProducts, ProductItem } from '../data/siteData';
import { Link } from '../lib/router';

interface ProductDetailPageProps {
  product: ProductItem;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ product }) => {
  const related = featuredProducts.filter((p) => p.id !== product.id);

  const specRows = [
    { label: 'Category', value: product.categoryLabel },
    { label: 'Origin', value: `${product.origin} (Maharashtra hubs)` },
    { label: 'Product Form', value: product.formsNote },
    { label: 'Varieties & Grades', value: 'Confirmed per buyer enquiry' },
    { label: 'Packaging Options', value: 'Export cartons, crates, or custom buyer specs' },
    { label: 'Seasonality & Availability', value: 'Confirmed against active harvest schedule' },
    { label: 'Bulk Quantities / MOQ', value: 'Confirmed during quotation stage' },
  ];

  return (
    <div className="bg-[#FFFFFF] text-[#111111]">
      {/* Distinct Split Editorial Product Hero */}
      <section className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10 pt-10 pb-18 lg:pt-14 lg:pb-24">
        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#525852] hover:text-[#111111] mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>All Products</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Large Photographic Showcase */}
          <div className="lg:col-span-6">
            <div className="aspect-square overflow-hidden bg-[#E4EBDD]">
              <img
                src={product.image}
                alt={product.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Minimal Specifications & Direct Enquiry */}
          <div className="lg:col-span-6 lg:pt-4">
            <p className="eyebrow mb-3">{product.categoryLabel}</p>
            <h1 className="font-display text-[38px] sm:text-[50px] font-bold leading-[1.04] tracking-[-0.03em] text-[#111111]">
              {product.name}
            </h1>
            <p className="mt-5 text-[16.5px] leading-relaxed text-[#525852] max-w-[540px]">
              {product.description}
            </p>

            {/* Clean Hairline Specification Table (Zero Fabricated Specs) */}
            <dl className="mt-8 divide-y divide-[#111111]/12 border-y border-[#111111]/12">
              {specRows.map((row) => (
                <div
                  key={row.label}
                  className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 text-[14px]"
                >
                  <dt className="sm:col-span-5 font-semibold text-[#111111]">{row.label}</dt>
                  <dd className="sm:col-span-7 text-[#525852]">{row.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <Link
                to={`/quote?product=${encodeURIComponent(product.name)}`}
                className="inline-flex items-center gap-2 rounded-md bg-[#142D20] px-7 py-3.5 text-[14px] font-semibold text-white hover:bg-[#0e2017] transition-colors"
              >
                <span>Request Quote for {product.name}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/faq"
                className="inline-flex items-center gap-1.5 pb-1 border-b border-[#111111] text-[14px] font-semibold text-[#111111] hover:border-[#C51E28] transition-colors"
              >
                <span>View FAQs</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Other Export Products */}
      <section className="bg-[#E4EBDD] py-18">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <p className="eyebrow mb-2">Explore More</p>
          <h2 className="font-display text-[28px] sm:text-[34px] font-bold text-[#111111] mb-8">
            Other Products in Our Portfolio
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {related.map((item) => (
              <Link key={item.id} to={`/products/${item.id}`} className="group block bg-[#FFFFFF]">
                <div className="aspect-square overflow-hidden bg-[#142D20]">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4 flex items-center justify-between gap-2">
                  <span className="font-display text-[15.5px] font-bold text-[#111111]">
                    {item.name.replace('Fresh ', '')}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#142D20] transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
