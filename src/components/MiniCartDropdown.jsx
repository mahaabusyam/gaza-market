import { Link } from 'react-router-dom';
import { CraftIcon, TrashIcon } from './icons';

// قائمة السلة المصغرة (تظهر أسفل أيقونة السلة في الهيدر)
export default function MiniCartDropdown({
  items,
  onRemove,
  onClose,
  dropdownRef,
}) {
  const totalPrice = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <div
      ref={dropdownRef}
      role="dialog"
      aria-label="معاينة سلة التسوق"
      className="animate-dropdown-enter fixed top-[70px] right-[12px] left-[12px] w-auto min-[641px]:absolute min-[641px]:top-[calc(100%+12px)] min-[641px]:left-0 min-[641px]:right-auto min-[641px]:w-[360px] max-h-[70vh] overflow-y-auto z-[9999] bg-surface-container-low rounded-lg shadow-[0_18px_40px_-8px_rgba(120,53,15,0.22)] border border-outline-variant/70"
    >
      {/* رأس القائمة */}
      <div className="px-gutter-md py-gutter-sm border-b border-outline-variant/50 bg-surface-container/60 flex items-center justify-between">
        <span className="font-title font-bold text-title-md text-dark-brown">
          سلة التسوق
        </span>
        <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
          {items.reduce((sum, item) => sum + item.quantity, 0)} منتجات
        </span>
      </div>

      {/* محتوى السلة */}
      {items.length === 0 ? (
        <div className="px-gutter-md py-gutter-xl text-center font-body text-body-sm text-on-surface-variant">
          سلة التسوق فارغة حالياً
        </div>
      ) : (
        <>
          <ul className="max-h-72 overflow-y-auto divide-y divide-outline-variant/40">
            {items.map(({ product, quantity }) => (
              <li
                key={product.id}
                className="px-gutter-md py-gutter-sm flex items-center gap-gutter-sm text-start"
              >
                {/* صورة مصغرة للمنتج */}
                <div
                  className="w-12 h-12 shrink-0 rounded-md overflow-hidden flex items-center justify-center text-dark-brown"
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
                      className="w-6 h-6"
                      strokeWidth={1.6}
                    />
                  )}
                </div>

                {/* تفاصيل المنتج */}
                <div className="flex-1 min-w-0">
                  <p className="font-title font-bold text-body-sm text-dark-brown truncate">
                    {product.name}
                  </p>
                  <div className="flex items-center gap-gutter-sm mt-0.5 text-body-sm">
                    <span
                      dir="ltr"
                      className="font-bold text-primary tabular-nums"
                    >
                      {product.price} ₪
                    </span>
                    <span className="text-on-surface-variant text-label-sm">
                      الكمية: <span dir="ltr">{quantity}</span>
                    </span>
                  </div>
                </div>

                {/* زر الإزالة */}
                <button
                  type="button"
                  onClick={() => onRemove(product.id)}
                  aria-label={`إزالة ${product.name} من السلة`}
                  className="w-8 h-8 shrink-0 rounded-md inline-flex items-center justify-center text-on-surface-variant hover:text-error hover:bg-secondary-container transition-colors duration-state-change ease-state-change cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <TrashIcon className="w-4 h-4" />
                </button>
              </li>
            ))}
          </ul>

          {/* الإجمالي وأزرار الإجراء */}
          <div className="px-gutter-md py-gutter-md border-t border-outline-variant/50 bg-surface-container/40 flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-on-surface-variant">
                الإجمالي
              </span>
              <span
                dir="ltr"
                className="font-title font-bold text-title-lg text-dark-brown tabular-nums"
              >
                {totalPrice.toFixed(2)} ₪
              </span>
            </div>

            <div className="grid grid-cols-2 gap-gutter-sm">
              <Link
                to="/cart"
                onClick={onClose}
                className="inline-flex items-center justify-center bg-surface-container-low text-dark-brown border border-outline-variant font-label text-label-md px-gutter-sm py-2.5 rounded-md hover:bg-primary-container transition-colors duration-state-change ease-state-change cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                عرض السلة
              </Link>
              <Link
                to="/checkout"
                onClick={onClose}
                className="inline-flex items-center justify-center bg-primary text-on-primary font-label text-label-md px-gutter-sm py-2.5 rounded-md shadow-cta hover:bg-dark-brown transition-colors duration-state-change ease-state-change cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                إتمام الطلب
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
