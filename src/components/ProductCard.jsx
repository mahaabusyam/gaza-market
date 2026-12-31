import { useEffect, useRef, useState } from 'react';
import { CartIcon, CheckIcon, CraftIcon } from './icons';

// بطاقة منتج قابلة لإعادة الاستخدام مع تأثيرات التمرير والنقر
export default function ProductCard({
  product,
  onAdd,
  isVisible = true,
  revealIndex = 0,
}) {
  const [added, setAdded] = useState(false);
  const [isPulsing, setIsPulsing] = useState(false);
  const timerRef = useRef(null);
  const pulseTimerRef = useRef(null);

  // تنظيف المؤقتات عند إلغاء تركيب المكون
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
      if (pulseTimerRef.current) {
        window.clearTimeout(pulseTimerRef.current);
      }
    };
  }, []);

  const triggerCardPulse = () => {
    setIsPulsing(false);
    window.requestAnimationFrame(() => {
      setIsPulsing(true);
    });
    if (pulseTimerRef.current) {
      window.clearTimeout(pulseTimerRef.current);
    }
    pulseTimerRef.current = window.setTimeout(() => {
      setIsPulsing(false);
    }, 320);
  };

  const handleAddClick = (event) => {
    event.stopPropagation();
    triggerCardPulse();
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
    <article
      onClick={triggerCardPulse}
      style={{ transitionDelay: isVisible ? `${revealIndex * 100}ms` : '0ms' }}
      className={`group w-full min-w-0 h-full bg-surface-container-low rounded-lg p-2.5 sm:p-gutter-md shadow-warm border border-outline-variant/60 flex flex-col justify-between gap-gutter-sm sm:gap-gutter-md cursor-pointer active:scale-[0.96] reveal-card ${
        isVisible ? 'is-visible' : ''
      } ${isPulsing ? 'animate-card-pulse' : ''}`}
    >
      <div className="flex flex-col gap-gutter-sm sm:gap-gutter-md min-w-0">
        <div
          className="w-full h-[140px] sm:h-56 rounded-md overflow-hidden flex items-center justify-center text-dark-brown"
          style={{ backgroundColor: product.bgColor }}
        >
          {product.image ? (
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
            />
          ) : (
            <div className="transition-transform duration-300 ease-out group-hover:scale-105">
              <CraftIcon name={product.icon} className="w-12 h-12 sm:w-16 sm:h-16" strokeWidth={1.5} />
            </div>
          )}
        </div>

        <div className="flex flex-col gap-1 sm:gap-gutter-xs text-start min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-0.5 sm:gap-gutter-sm min-w-0">
            <h3 className="font-title font-bold text-sm sm:text-title-md text-dark-brown leading-snug">
              {product.name}
            </h3>
            <span
              dir="ltr"
              className="font-title font-bold text-sm sm:text-title-md text-primary tabular-nums shrink-0"
            >
              {product.price} ₪
            </span>
          </div>
          {product.description ? (
            <p className="font-body text-xs sm:text-body-sm text-on-surface-variant leading-relaxed">
              {product.description}
            </p>
          ) : (
            <p className="font-body text-xs sm:text-body-sm text-on-surface-variant">
              بواسطة {product.artisanName}
            </p>
          )}
        </div>
      </div>

      <div>
        <button
          type="button"
          onClick={handleAddClick}
          aria-label={`أضف ${product.name} إلى السلة`}
          className={`w-full inline-flex items-center justify-center gap-1.5 sm:gap-gutter-sm font-label text-label-md sm:text-label-lg px-2.5 sm:px-6 py-2.5 sm:py-3 min-h-10 sm:min-h-11 rounded-md shadow-cta active:scale-[0.97] transition-all duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer ${
            added
              ? 'bg-dark-brown text-on-dark-brown'
              : 'bg-primary text-on-primary hover:bg-dark-brown'
          }`}
        >
          {added ? (
            <>
              <CheckIcon className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
              <span>تمت الإضافة</span>
            </>
          ) : (
            <>
              <CartIcon className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
              <span>أضف للسلة</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
}
