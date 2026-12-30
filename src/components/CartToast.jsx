import { CheckIcon } from './icons';

// إشعار منبثق يظهر أسفل الشاشة عند إضافة منتج للسلة
export default function CartToast({ toast }) {
  if (!toast) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 inset-x-0 z-50 flex justify-center px-page-margin pointer-events-none"
    >
      <div
        key={toast.id}
        className="animate-toast-enter pointer-events-auto inline-flex items-center gap-gutter-sm bg-dark-brown text-on-dark-brown px-gutter-lg py-gutter-sm rounded-lg shadow-warm-lg border border-primary-container/25 font-label text-label-md"
      >
        <span
          className="w-6 h-6 shrink-0 rounded-full bg-primary text-on-primary inline-flex items-center justify-center"
          aria-hidden="true"
        >
          <CheckIcon className="w-4 h-4" />
        </span>
        <span>تمت إضافة {toast.productName} إلى السلة</span>
      </div>
    </div>
  );
}
