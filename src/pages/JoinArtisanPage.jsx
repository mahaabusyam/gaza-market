import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon, CheckIcon, WhatsAppIcon } from '../components/icons';

// رقم واتساب المتجر (للاستبدال لاحقاً)
const WHATSAPP_NUMBER = '970590000000';

// المدن المتاحة في قطاع غزة
const CITIES = [
  'غزة',
  'خان يونس',
  'رفح',
  'دير البلح',
  'النصيرات',
  'جباليا',
  'بيت لاهيا',
];

// أنواع الحرف المتاحة
const CRAFT_TYPES = [
  'فخار',
  'تطريز',
  'خشب زيتون',
  'سلال قش',
  'صابون',
  'أخرى',
];

export default function JoinArtisanPage() {
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    city: '',
    craftType: '',
    projectName: '',
    notes: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState('');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [submitted]);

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
      nextErrors.phone = 'يرجى إدخال رقم الجوال (واتساب)';
    }
    if (!form.city.trim()) {
      nextErrors.city = 'يرجى اختيار المدينة';
    }
    if (!form.craftType.trim()) {
      nextErrors.craftType = 'يرجى اختيار نوع الحرفة';
    }
    if (!form.projectName.trim()) {
      nextErrors.projectName = 'يرجى إدخال اسم مشروعك أو ورشتك';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildWhatsAppUrl = () => {
    const notesValue = form.notes.trim() || 'لا يوجد';
    const message =
      `طلب انضمام حرفي جديد:\n` +
      `الاسم: ${form.fullName.trim()}\n` +
      `الجوال: ${form.phone.trim()}\n` +
      `المدينة: ${form.city}\n` +
      `الحرفة: ${form.craftType}\n` +
      `المشروع: ${form.projectName.trim()}\n` +
      `الوصف: ${notesValue}`;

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

    setSubmitted(true);
  };

  // شاشة نجاح الإرسال مع حركة تأكيد
  if (submitted) {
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
            تم استلام طلبك! سنتواصل معك قريباً لمراجعة منتجاتك
          </h1>

          <p
            className="animate-hero-item font-body text-body-md text-on-surface-variant max-w-md"
            style={{ animationDelay: '220ms' }}
          >
            سعداء بانضمامك إلى عائلة حرفيي سوق غزة. تم تجهيز تفاصيل طلبك لإرسالها
            عبر واتساب.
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

  const inputBaseClass =
    'w-full rounded-md bg-surface-container-low border px-gutter-md py-3 font-body text-body-md text-on-surface placeholder:text-outline transition-colors duration-state-change ease-state-change focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20';

  return (
    <section className="max-w-3xl mx-auto px-page-margin md:px-gutter-xl py-section-sm md:py-section-lg">
      {/* رابط العودة للرئيسية */}
      <div className="mb-gutter-lg text-start">
        <Link
          to="/"
          className="inline-flex items-center gap-gutter-xs font-label text-label-md text-primary hover:text-dark-brown transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-sm"
        >
          <ArrowRightIcon className="w-4 h-4" />
          <span>العودة إلى الرئيسية</span>
        </Link>
      </div>

      {/* عنوان الصفحة والوصف */}
      <div className="animate-hero-item text-center mb-gutter-xl flex flex-col items-center gap-gutter-sm">
        <h1 className="font-display font-bold text-display-lg-mobile md:text-headline-lg text-dark-brown text-balance">
          انضم كحرفي إلى سوق غزة
        </h1>
        <p className="font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty max-w-2xl">
          اعرض منتجاتك الحرفية لأهالي غزة، وبيع بدون متجر. احنا بنسوقلك، وانت
          بتشتغل بحرفتك.
        </p>
      </div>

      {/* نموذج تقديم طلب الانضمام */}
      <form
        onSubmit={handleSubmit}
        noValidate
        style={{ animationDelay: '120ms' }}
        className="animate-hero-item bg-surface-container-low rounded-xl p-gutter-lg md:p-gutter-xl shadow-warm border border-outline-variant/60 flex flex-col gap-gutter-md text-start"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
          {/* الاسم الكامل */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="artisan-fullName"
              className="font-label text-label-md text-dark-brown"
            >
              الاسم الكامل <span className="text-error">*</span>
            </label>
            <input
              id="artisan-fullName"
              name="fullName"
              type="text"
              autoComplete="name"
              value={form.fullName}
              onChange={handleChange}
              placeholder="مثال: سارة خالد"
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? 'artisan-fullName-error' : undefined}
              className={`${inputBaseClass} ${
                errors.fullName ? 'border-error' : 'border-outline-variant'
              }`}
            />
            {errors.fullName && (
              <p
                id="artisan-fullName-error"
                role="alert"
                className="font-body text-body-sm text-error"
              >
                {errors.fullName}
              </p>
            )}
          </div>

          {/* رقم الجوال (واتساب) */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="artisan-phone"
              className="font-label text-label-md text-dark-brown"
            >
              رقم الجوال (واتساب) <span className="text-error">*</span>
            </label>
            <input
              id="artisan-phone"
              name="phone"
              type="tel"
              dir="ltr"
              autoComplete="tel"
              value={form.phone}
              onChange={handleChange}
              placeholder="059xxxxxxx"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'artisan-phone-error' : undefined}
              className={`${inputBaseClass} text-start ${
                errors.phone ? 'border-error' : 'border-outline-variant'
              }`}
            />
            {errors.phone && (
              <p
                id="artisan-phone-error"
                role="alert"
                className="font-body text-body-sm text-error"
              >
                {errors.phone}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
          {/* المدينة */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="artisan-city"
              className="font-label text-label-md text-dark-brown"
            >
              المدينة <span className="text-error">*</span>
            </label>
            <select
              id="artisan-city"
              name="city"
              value={form.city}
              onChange={handleChange}
              aria-invalid={Boolean(errors.city)}
              aria-describedby={errors.city ? 'artisan-city-error' : undefined}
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
                id="artisan-city-error"
                role="alert"
                className="font-body text-body-sm text-error"
              >
                {errors.city}
              </p>
            )}
          </div>

          {/* نوع الحرفة */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="artisan-craftType"
              className="font-label text-label-md text-dark-brown"
            >
              نوع الحرفة <span className="text-error">*</span>
            </label>
            <select
              id="artisan-craftType"
              name="craftType"
              value={form.craftType}
              onChange={handleChange}
              aria-invalid={Boolean(errors.craftType)}
              aria-describedby={errors.craftType ? 'artisan-craftType-error' : undefined}
              className={`${inputBaseClass} ${
                errors.craftType ? 'border-error' : 'border-outline-variant'
              }`}
            >
              <option value="">اختر نوع الحرفة</option>
              {CRAFT_TYPES.map((craft) => (
                <option key={craft} value={craft}>
                  {craft}
                </option>
              ))}
            </select>
            {errors.craftType && (
              <p
                id="artisan-craftType-error"
                role="alert"
                className="font-body text-body-sm text-error"
              >
                {errors.craftType}
              </p>
            )}
          </div>
        </div>

        {/* اسم مشروعك / ورشتك */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="artisan-projectName"
            className="font-label text-label-md text-dark-brown"
          >
            اسم مشروعك / ورشتك <span className="text-error">*</span>
          </label>
          <input
            id="artisan-projectName"
            name="projectName"
            type="text"
            value={form.projectName}
            onChange={handleChange}
            placeholder="مثال: ورشة الأصالة للتطريز"
            aria-invalid={Boolean(errors.projectName)}
            aria-describedby={errors.projectName ? 'artisan-projectName-error' : undefined}
            className={`${inputBaseClass} ${
              errors.projectName ? 'border-error' : 'border-outline-variant'
            }`}
          />
          {errors.projectName && (
            <p
              id="artisan-projectName-error"
              role="alert"
              className="font-body text-body-sm text-error"
            >
              {errors.projectName}
            </p>
          )}
        </div>

        {/* وصف منتجاتك (ملاحظات - اختياري) */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="artisan-notes"
            className="font-label text-label-md text-dark-brown"
          >
            وصف منتجاتك (ملاحظات){' '}
            <span className="text-on-surface-variant font-normal">(اختياري)</span>
          </label>
          <textarea
            id="artisan-notes"
            name="notes"
            rows={4}
            value={form.notes}
            onChange={handleChange}
            placeholder="حدثنا عن منتجاتك اليدوية، المواد المستخدمة، أو متوسط الأسعار"
            className={`${inputBaseClass} border-outline-variant resize-none`}
          />
        </div>

        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary font-label text-label-lg px-6 py-3.5 min-h-12 rounded-md shadow-cta hover:bg-dark-brown active:scale-[0.97] transition-all duration-state-change ease-state-change cursor-pointer mt-gutter-xs focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <WhatsAppIcon className="w-5 h-5" />
          <span>إرسال طلب الانضمام</span>
        </button>
      </form>
    </section>
  );
}
