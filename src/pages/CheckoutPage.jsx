import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRightIcon,
  CartIcon,
  CheckIcon,
  CraftIcon,
  WhatsAppIcon,
} from '../components/icons';

// رسوم التوصيل الثابتة ورقم واتساب المتجر (للاستبدال لاحقاً)
const DELIVERY_FEE = 20;
const WHATSAPP_NUMBER = '970590000000';

// قائمة المدن المتاحة في قطاع غزة
const CITIES = [
  'غزة',
  'خان يونس',
  'رفح',
  'دير البلح',
  'النصيرات',
  'جباليا',
  'بيت لاهيا',
];

export default function CheckoutPage({ items, onClearCart }) {
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    city: '',
    address: '',
    notes: '',
  });
  const [errors, setErrors] = useState({});
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState('');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [orderSuccess]);

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const total = subtotal + DELIVERY_FEE;

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.fullName.trim()) {
      nextErrors.fullName = 'يرجى إدخال الاسم الكامل';
    }
    if (!form.phone.trim()) {
      nextErrors.phone = 'يرجى إدخال رقم الجوال';
    }
    if (!form.city.trim()) {
      nextErrors.city = 'يرجى اختيار المدينة';
    }
    if (!form.address.trim()) {
      nextErrors.address = 'يرجى إدخال العنوان بالتفصيل';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildWhatsAppUrl = () => {
    const productLines = items
      .map(
        ({ product, quantity }) =>
          `- ${product.name} x ${quantity} = ${(product.price * quantity).toFixed(2)} شيكل`
      )
      .join('\n');

    const notesValue = form.notes.trim() || 'لا توجد';
    const message =
      `طلب جديد من سوق غزة:\n\n` +
      `${productLines}\n\n` +
      `المجموع الفرعي: ${subtotal.toFixed(2)} شيكل\n` +
      `رسوم التوصيل: ${DELIVERY_FEE.toFixed(2)} شيكل\n` +
      `الاسم: ${form.fullName.trim()}\n` +
      `الجوال: ${form.phone.trim()}\n` +
      `المدينة: ${form.city}\n` +
      `العنوان: ${form.address.trim()}\n` +
      `الملاحظات: ${notesValue}\n\n` +
      `الإجمالي: ${total.toFixed(2)} شيكل`;

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) {
      return;
    }

    const url = buildWhatsAppUrl();
    setWhatsappUrl(url);

    // فتح رابط واتساب عبر عنصر رابط آمن دون استخدام window.open
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    onClearCart();
    setOrderSuccess(true);
  };

  // صفحة نجاح الطلب مع حركة تأكيد
  if (orderSuccess) {
    return (
      <section className="max-w-3xl mx-auto px-page-margin md:px-gutter-xl py-section-lg">
        <div className="animate-hero-item bg-surface-container-low rounded-xl p-gutter-xl shadow-warm-lg border border-outline-variant/60 flex flex-col items-center text-center gap-gutter-md">
          <div
            className="why-icon-box is-visible w-20 h-20 rounded-full bg-primary-container text-dark-brown flex items-center justify-center shadow-warm"
            aria-hidden="true"
          >
            <span className="why-icon-shine" />
            <CheckIcon className="w-10 h-10 relative z-10 text-primary" />
          </div>

          <h1
            className="animate-hero-item font-headline font-bold text-headline-md md:text-headline-lg text-dark-brown text-balance"
            style={{ animationDelay: '140ms' }}
          >
            تم استلام طلبك بنجاح! سنتواصل معك قريباً
          </h1>

          <p
            className="animate-hero-item font-body text-body-md text-on-surface-variant max-w-md"
            style={{ animationDelay: '220ms' }}
          >
            شكراً لدعمك حرفيي غزة. تم تجهيز تفاصيل طلبك لإرسالها عبر واتساب.
          </p>

          <div
            className="animate-hero-item flex flex-wrap items-center justify-center gap-gutter-md pt-gutter-xs"
            style={{ animationDelay: '300ms' }}
          >
            <Link
              to="/"
              className="inline-flex items-center justify-center bg-primary text-on-primary font-label text-label-lg px-6 py-3 min-h-11 rounded-md shadow-cta hover:bg-dark-brown active:scale-[0.97] transition-all duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              العودة للرئيسية
            </Link>

            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-gutter-xs bg-surface-container-low text-dark-brown border border-outline-variant font-label text-label-lg px-6 py-3 min-h-11 rounded-md hover:bg-primary-container transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <WhatsAppIcon className="w-5 h-5 text-primary" />
                <span>فتح واتساب مرة أخرى</span>
              </a>
            )}
          </div>
        </div>
      </section>
    );
  }

  // إذا كانت السلة فارغة عند فتح صفحة الدفع مباشرة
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
            أضف منتجات إلى سلتك أولاً لتتمكن من إتمام الطلب عبر واتساب.
          </p>
          <Link
            to="/#products"
            className="inline-flex items-center justify-center bg-primary text-on-primary font-label text-label-lg px-6 py-3 min-h-11 rounded-md shadow-cta hover:bg-dark-brown transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            تصفح المنتجات
          </Link>
        </div>
      </section>
    );
  }

  const inputBaseClass =
    'w-full rounded-md bg-surface-container-low border px-gutter-md py-3 font-body text-body-md text-on-surface placeholder:text-outline transition-colors duration-state-change ease-state-change focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20';

  return (
    <section className="max-w-6xl mx-auto px-page-margin md:px-gutter-xl py-section-sm md:py-section-lg">
      {/* رأس الصفحة */}
      <div className="animate-hero-item flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-sm mb-gutter-xl">
        <div className="text-start">
          <h1 className="font-headline font-bold text-headline-md md:text-headline-lg text-dark-brown">
            إتمام الطلب
          </h1>
          <p className="font-body text-body-sm text-on-surface-variant mt-1">
            أكمل بيانات التوصيل لتأكيد طلبك مباشرة عبر واتساب
          </p>
        </div>
        <Link
          to="/cart"
          className="inline-flex items-center gap-gutter-xs font-label text-label-md text-primary hover:text-dark-brown transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-sm"
        >
          <ArrowRightIcon className="w-4 h-4" />
          <span>العودة إلى السلة</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        {/* نموذج بيانات التوصيل */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="animate-hero-item lg:col-span-7 bg-surface-container-low rounded-xl p-gutter-lg md:p-gutter-xl shadow-warm border border-outline-variant/60 flex flex-col gap-gutter-md text-start"
        >
          <h2 className="font-headline font-bold text-headline-md text-dark-brown pb-gutter-sm border-b border-outline-variant/50">
            بيانات التوصيل
          </h2>

          {/* الاسم الكامل */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="fullName"
              className="font-label text-label-md text-dark-brown"
            >
              الاسم الكامل <span className="text-error">*</span>
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              autoComplete="name"
              value={form.fullName}
              onChange={handleChange}
              placeholder="مثال: أحمد محمود"
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? 'fullName-error' : undefined}
              className={`${inputBaseClass} ${
                errors.fullName ? 'border-error' : 'border-outline-variant'
              }`}
            />
            {errors.fullName && (
              <p
                id="fullName-error"
                role="alert"
                className="font-body text-body-sm text-error"
              >
                {errors.fullName}
              </p>
            )}
          </div>

          {/* رقم الجوال */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="phone"
              className="font-label text-label-md text-dark-brown"
            >
              رقم الجوال <span className="text-error">*</span>
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              dir="ltr"
              autoComplete="tel"
              value={form.phone}
              onChange={handleChange}
              placeholder="059xxxxxxx"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'phone-error' : undefined}
              className={`${inputBaseClass} text-start ${
                errors.phone ? 'border-error' : 'border-outline-variant'
              }`}
            />
            {errors.phone && (
              <p
                id="phone-error"
                role="alert"
                className="font-body text-body-sm text-error"
              >
                {errors.phone}
              </p>
            )}
          </div>

          {/* المدينة */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="city"
              className="font-label text-label-md text-dark-brown"
            >
              المدينة <span className="text-error">*</span>
            </label>
            <select
              id="city"
              name="city"
              value={form.city}
              onChange={handleChange}
              aria-invalid={Boolean(errors.city)}
              aria-describedby={errors.city ? 'city-error' : undefined}
              className={`${inputBaseClass} ${
                errors.city ? 'border-error' : 'border-outline-variant'
              }`}
            >
              <option value="">اختر المدينة</option>
              {CITIES.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
            {errors.city && (
              <p
                id="city-error"
                role="alert"
                className="font-body text-body-sm text-error"
              >
                {errors.city}
              </p>
            )}
          </div>

          {/* العنوان بالتفصيل */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="address"
              className="font-label text-label-md text-dark-brown"
            >
              العنوان بالتفصيل <span className="text-error">*</span>
            </label>
            <input
              id="address"
              name="address"
              type="text"
              autoComplete="street-address"
              value={form.address}
              onChange={handleChange}
              placeholder="الحي، الشارع، أقرب معلم"
              aria-invalid={Boolean(errors.address)}
              aria-describedby={errors.address ? 'address-error' : undefined}
              className={`${inputBaseClass} ${
                errors.address ? 'border-error' : 'border-outline-variant'
              }`}
            />
            {errors.address && (
              <p
                id="address-error"
                role="alert"
                className="font-body text-body-sm text-error"
              >
                {errors.address}
              </p>
            )}
          </div>

          {/* ملاحظات (اختياري) */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="notes"
              className="font-label text-label-md text-dark-brown"
            >
              ملاحظات <span className="text-on-surface-variant font-normal">(اختياري)</span>
            </label>
            <textarea
              id="notes"
              name="notes"
              rows={3}
              value={form.notes}
              onChange={handleChange}
              placeholder="أي تعليمات إضافية للتوصيل أو تغليف الهدية"
              className={`${inputBaseClass} border-outline-variant resize-none`}
            />
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary font-label text-label-lg px-6 py-3.5 min-h-12 rounded-md shadow-cta hover:bg-dark-brown active:scale-[0.97] transition-all duration-state-change ease-state-change cursor-pointer mt-gutter-xs focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <WhatsAppIcon className="w-5 h-5" />
            <span>تأكيد الطلب عبر واتساب</span>
          </button>
        </form>

        {/* ملخص الطلب الجانبي */}
        <aside
          style={{ animationDelay: '140ms' }}
          className="animate-hero-item lg:col-span-5 bg-surface-container-low rounded-xl p-gutter-lg shadow-warm border border-outline-variant/60 flex flex-col gap-gutter-md lg:sticky lg:top-24"
        >
          <h2 className="font-headline font-bold text-headline-md text-dark-brown text-start pb-gutter-sm border-b border-outline-variant/50">
            ملخص الطلب
          </h2>

          <ul className="divide-y divide-outline-variant/40">
            {items.map(({ product, quantity }) => (
              <li
                key={product.id}
                className="py-gutter-sm flex items-center gap-gutter-sm text-start"
              >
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
                <div className="flex-1 min-w-0">
                  <p className="font-title font-bold text-body-sm text-dark-brown truncate">
                    {product.name}
                  </p>
                  <p className="font-body text-label-sm text-on-surface-variant">
                    الكمية: <span dir="ltr">{quantity}</span>
                  </p>
                </div>
                <span
                  dir="ltr"
                  className="font-title font-bold text-body-sm text-dark-brown tabular-nums shrink-0"
                >
                  {(product.price * quantity).toFixed(2)} ₪
                </span>
              </li>
            ))}
          </ul>

          <div className="pt-gutter-sm border-t border-outline-variant/50 flex flex-col gap-gutter-xs text-body-md">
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
            <div className="pt-gutter-sm mt-gutter-xs border-t border-outline-variant/50 flex items-center justify-between">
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
        </aside>
      </div>
    </section>
  );
}
