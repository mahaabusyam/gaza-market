import { CheckIcon } from './icons';

// إشعار منبثق يظهر أسفل الشاشة لمدة ثانيتين عند إضافة منتج للسلة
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
        className="animate-toast-enter pointer-events-auto inline-flex items-center gap-gutter-sm bg-dark-brown text-on-dark-brown px-gutter-md py-gutter-sm rounded-lg shadow-warm-lg border border-primary-container/25 font-label text-label-md"
      >
        <span
          className="w-5 h-5 shrink-0 rounded-full bg-primary text-on-primary inline-flex items-center justify-center"
          aria-hidden="true"
        >
          <CheckIcon className="w-3.5 h-3.5" />
        </span>
        <span>تمت الإضافة إلى السلة</span>
      </div>
    </div>
  );
}
