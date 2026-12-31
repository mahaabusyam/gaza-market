import { useState } from 'react';
import { categories } from '../data/market';
import useScrollReveal from '../hooks/useScrollReveal';
import ProductCard from './ProductCard';

const ALL_CATEGORY = 'الكل';

export default function ProductsSection({ products, onAdd }) {
  const [sectionRef, isVisible] = useScrollReveal({ threshold: 0 });
  const [activeCategory, setActiveCategory] = useState(ALL_CATEGORY);

  const filterOptions = [ALL_CATEGORY, ...categories];
  const filteredProducts =
    activeCategory === ALL_CATEGORY
      ? products
      : products.filter((product) => product.category === activeCategory);

  return (
    <section
      id="products"
      ref={sectionRef}
      className={`block w-full max-w-6xl mx-auto px-[12px] sm:px-page-margin md:px-gutter-xl py-section-sm md:py-section-lg reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-sm mb-gutter-lg">
        <h2 className="font-headline font-bold text-headline-md md:text-headline-lg text-dark-brown text-start">
          منتجات مميزة
        </h2>
        <p className="font-body text-body-sm text-on-surface-variant text-start">
          قطع بكميات محدودة مصنوعة بتقنيات تراثية
        </p>
      </div>

      {/* أزرار تصفية الفئات بما فيها حرف يدوية - تلتف بسلاسة على الجوال */}
      <div
        role="tablist"
        aria-label="تصفية المنتجات حسب الفئة"
        className="flex flex-wrap overflow-x-visible items-center gap-gutter-sm mb-gutter-xl"
      >
        {filterOptions.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(category)}
              className={`px-gutter-md py-2 rounded-full font-label text-label-md transition-all duration-state-change ease-state-change cursor-pointer active:scale-[0.96] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                isActive
                  ? 'bg-primary text-on-primary shadow-cta'
                  : 'bg-surface-container-low text-dark-brown border border-outline-variant hover:bg-primary-container'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* شبكة متجاوبة: عمودان بمسافة 12px على الجوال، وثلاثة أعمدة على سطح المكتب */}
      <div className="grid grid-cols-2 lg:grid-cols-3 items-stretch gap-[12px] sm:gap-gutter-lg w-full">
        {filteredProducts.map((product, index) => (
          <ProductCard
            key={`${activeCategory}-${product.id}`}
            product={product}
            onAdd={onAdd}
            isVisible={isVisible}
            revealIndex={Math.min(index, 5)}
          />
        ))}
      </div>
    </section>
  );
}
