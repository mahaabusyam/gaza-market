import { useEffect, useRef, useState } from 'react';
import { CartIcon, CheckIcon, CraftIcon } from './icons';

// بطاقة منتج قابلة لإعادة الاستخدام
export default function ProductCard({ product, onAdd }) {
  const [added, setAdded] = useState(false);
  const timerRef = useRef(null);

  // تنظيف المؤقت عند إلغاء تركيب المكون
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleAddClick = () => {
    onAdd(product);
    setAdded(true);

    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
    }

    timerRef.current = window.setTimeout(() => {
      setAdded(false);
    }, 1500);
  };

  return (
    <article className="h-full bg-surface-container-low rounded-lg p-gutter-md shadow-warm border border-outline-variant/60 flex flex-col justify-between gap-gutter-md">
      <div className="flex flex-col gap-gutter-md">
        <div
          className="w-full h-56 rounded-md flex items-center justify-center text-dark-brown"
          style={{ backgroundColor: product.bgColor }}
          aria-hidden="true"
        >
          <CraftIcon name={product.icon} className="w-16 h-16" strokeWidth={1.5} />
        </div>

        <div className="flex flex-col gap-gutter-xs text-start">
          <div className="flex items-start justify-between gap-gutter-sm">
            <h3 className="font-title font-bold text-title-md text-dark-brown">
              {product.name}
            </h3>
            <span
              dir="ltr"
              className="font-title font-bold text-title-md text-primary tabular-nums shrink-0"
            >
              ${product.price.toFixed(2)}
            </span>
          </div>
          <p className="font-body text-body-sm text-on-surface-variant">
            بواسطة {product.artisanName}
          </p>
        </div>
      </div>

      <div>
        <button
          type="button"
          onClick={handleAddClick}
          aria-label={`أضف ${product.name} إلى السلة`}
          className={`w-full inline-flex items-center justify-center gap-gutter-sm font-label text-label-lg px-6 py-3 min-h-11 rounded-md shadow-cta transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer ${
            added
              ? 'bg-dark-brown text-on-dark-brown'
              : 'bg-primary text-on-primary hover:bg-dark-brown'
          }`}
        >
          {added ? (
            <>
              <CheckIcon className="w-5 h-5" />
              <span>تمت الإضافة</span>
            </>
          ) : (
            <>
              <CartIcon className="w-5 h-5" />
              <span>أضف للسلة</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
}
