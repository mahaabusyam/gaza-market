import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRightIcon,
  CartIcon,
  CraftIcon,
  MinusIcon,
  PlusIcon,
  TrashIcon,
} from '../components/icons';

// رسوم التوصيل الثابتة بالشيكل
const DELIVERY_FEE = 20;

export default function CartPage({ items, onUpdateQuantity, onRemove }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const total = subtotal + DELIVERY_FEE;

  // حالة السلة الفارغة
  if (items.length === 0) {
    return (
      <section className="max-w-4xl mx-auto px-page-margin md:px-gutter-xl py-section-lg">
        <div className="animate-hero-item bg-surface-container-low rounded-xl p-gutter-xl shadow-warm border border-outline-variant/60 flex flex-col items-center text-center gap-gutter-md">
          <span
            className="w-20 h-20 rounded-full bg-primary-container text-dark-brown flex items-center justify-center"
            aria-hidden="true"
          >
            <CartIcon className="w-10 h-10" />
          </span>
          <h1 className="font-headline font-bold text-headline-lg text-dark-brown">
            سلتك فارغة
          </h1>
          <p className="font-body text-body-md text-on-surface-variant max-w-md">
            لم تقم بإضافة أي منتجات يدوية بعد. استكشف إبداعات حرفيي غزة وأضف ما
            يعجبك إلى السلة.
          </p>
          <Link
            to="/#products"
            className="inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary font-label text-label-lg px-6 py-3 min-h-11 rounded-md shadow-cta hover:bg-dark-brown active:scale-[0.97] transition-all duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <span>تصفح المنتجات</span>
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-6xl mx-auto px-page-margin md:px-gutter-xl py-section-sm md:py-section-lg">
      {/* رأس الصفحة */}
      <div className="animate-hero-item flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-sm mb-gutter-xl">
        <div className="text-start">
          <h1 className="font-headline font-bold text-headline-md md:text-headline-lg text-dark-brown">
            سلة التسوق
          </h1>
          <p className="font-body text-body-sm text-on-surface-variant mt-1">
            راجع منتجاتك وعدّل الكميات قبل إتمام الطلب
          </p>
        </div>
        <Link
          to="/"
          className="inline-flex items-center gap-gutter-xs font-label text-label-md text-primary hover:text-dark-brown transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-sm"
        >
          <ArrowRightIcon className="w-4 h-4" />
          <span>متابعة التسوق</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        {/* قائمة المنتجات */}
        <div className="lg:col-span-8 flex flex-col gap-gutter-md">
          {items.map(({ product, quantity }, index) => (
            <article
              key={product.id}
              style={{ animationDelay: `${index * 80}ms` }}
              className="animate-hero-item bg-surface-container-low rounded-lg p-gutter-md sm:p-gutter-lg shadow-warm border border-outline-variant/60 flex flex-col sm:flex-row sm:items-center gap-gutter-md"
            >
              {/* صورة المنتج المصغرة */}
              <div
                className="w-full sm:w-24 h-36 sm:h-24 shrink-0 rounded-md overflow-hidden flex items-center justify-center text-dark-brown"
                style={{ backgroundColor: product.bgColor }}
              >
                {product.image ? (
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <CraftIcon
                    name={product.icon}
                    className="w-12 h-12 sm:w-10 sm:h-10"
                    strokeWidth={1.6}
                  />
                )}
              </div>

              {/* معلومات المنتج */}
              <div className="flex-1 min-w-0 text-start flex flex-col gap-1">
                <h2 className="font-title font-bold text-title-md text-dark-brown">
                  {product.name}
                </h2>
                <p className="font-body text-body-sm text-on-surface-variant">
                  بواسطة {product.artisanName}
                </p>
                <p className="font-body text-body-sm text-on-surface-variant mt-0.5">
                  السعر:{' '}
                  <span
                    dir="ltr"
                    className="inline-block font-bold text-primary tabular-nums"
                  >
                    {product.price.toFixed(2)} ₪
                  </span>
                </p>
              </div>

              {/* التحكم بالكمية والإزالة */}
              <div className="flex items-center justify-between sm:justify-end gap-gutter-md pt-gutter-sm sm:pt-0 border-t sm:border-t-0 border-outline-variant/40">
                <div className="inline-flex items-center rounded-md border border-outline-variant bg-surface-container-low overflow-hidden">
                  <button
                    type="button"
                    onClick={() => onUpdateQuantity(product.id, -1)}
                    disabled={quantity <= 1}
                    aria-label={`تقليل كمية ${product.name}`}
                    className="w-9 h-9 inline-flex items-center justify-center text-dark-brown hover:bg-surface-container disabled:opacity-40 disabled:cursor-not-allowed transition-colors duration-state-change ease-state-change cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary"
                  >
                    <MinusIcon className="w-4 h-4" />
                  </button>
                  <span
                    dir="ltr"
                    aria-live="polite"
                    className="min-w-10 text-center font-title font-bold text-body-md text-dark-brown tabular-nums"
                  >
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => onUpdateQuantity(product.id, 1)}
                    aria-label={`زيادة كمية ${product.name}`}
                    className="w-9 h-9 inline-flex items-center justify-center text-dark-brown hover:bg-surface-container transition-colors duration-state-change ease-state-change cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary"
                  >
                    <PlusIcon className="w-4 h-4" />
                  </button>
                </div>

                <span
                  dir="ltr"
                  className="font-title font-bold text-title-md text-dark-brown tabular-nums min-w-[78px] text-end"
                >
                  {(product.price * quantity).toFixed(2)} ₪
                </span>

                <button
                  type="button"
                  onClick={() => onRemove(product.id)}
                  aria-label={`إزالة ${product.name} من السلة`}
                  className="w-9 h-9 shrink-0 rounded-md inline-flex items-center justify-center text-on-surface-variant hover:text-error hover:bg-secondary-container transition-colors duration-state-change ease-state-change cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <TrashIcon className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* صندوق ملخص الطلب */}
        <aside
          style={{ animationDelay: '160ms' }}
          className="animate-hero-item lg:col-span-4 bg-surface-container-low rounded-xl p-gutter-lg shadow-warm border border-outline-variant/60 flex flex-col gap-gutter-md lg:sticky lg:top-24"
        >
          <h2 className="font-headline font-bold text-headline-md text-dark-brown text-start pb-gutter-sm border-b border-outline-variant/50">
            ملخص الطلب
          </h2>

          <div className="flex flex-col gap-gutter-sm text-body-md">
            <div className="flex items-center justify-between">
              <span className="text-on-surface-variant">المجموع الفرعي</span>
              <span
                dir="ltr"
                className="font-bold text-dark-brown tabular-nums"
              >
                {subtotal.toFixed(2)} ₪
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-on-surface-variant">رسوم التوصيل</span>
              <span
                dir="ltr"
                className="font-bold text-dark-brown tabular-nums"
              >
                {DELIVERY_FEE.toFixed(2)} ₪
              </span>
            </div>

            <div className="pt-gutter-sm border-t border-outline-variant/50 flex items-center justify-between">
              <span className="font-title font-bold text-title-md text-dark-brown">
                الإجمالي
              </span>
              <span
                dir="ltr"
                className="font-title font-bold text-title-lg text-primary tabular-nums"
              >
                {total.toFixed(2)} ₪
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-gutter-sm pt-gutter-xs">
            <Link
              to="/checkout"
              className="w-full inline-flex items-center justify-center bg-primary text-on-primary font-label text-label-lg px-6 py-3 min-h-11 rounded-md shadow-cta hover:bg-dark-brown active:scale-[0.97] transition-all duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              إتمام الطلب
            </Link>
            <Link
              to="/"
              className="w-full inline-flex items-center justify-center bg-surface-container-low text-dark-brown border border-outline-variant font-label text-label-lg px-6 py-3 min-h-11 rounded-md hover:bg-primary-container active:scale-[0.97] transition-all duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              متابعة التسوق
            </Link>
          </div>
        </aside>
      </div>
    </section>
  );
}
