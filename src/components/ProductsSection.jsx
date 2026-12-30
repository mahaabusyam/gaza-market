import useScrollReveal from '../hooks/useScrollReveal';
import ProductCard from './ProductCard';

export default function ProductsSection({ products, onAdd }) {
  const [sectionRef, isVisible] = useScrollReveal();

  return (
    <section
      id="products"
      ref={sectionRef}
      className={`max-w-6xl mx-auto px-page-margin md:px-gutter-xl py-section-sm md:py-section-lg reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-sm mb-gutter-xl">
        <h2 className="font-headline font-bold text-headline-md md:text-headline-lg text-dark-brown text-start">
          منتجات مميزة
        </h2>
        <p className="font-body text-body-sm text-on-surface-variant text-start">
          قطع بكميات محدودة مصنوعة بتقنيات تراثية
        </p>
      </div>

      {/* شبكة متجاوبة: عمود واحد للجوال، عمودان للتابلت، ثلاثة أعمدة لسطح المكتب */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 items-stretch gap-gutter-lg">
        {products.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            onAdd={onAdd}
            isVisible={isVisible}
            revealIndex={index}
          />
        ))}
      </div>
    </section>
  );
}
