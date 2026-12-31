import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  LogoutIcon,
  OrdersIcon,
  PaymentsIcon,
  PhoneIcon,
  ProductsIcon,
  StoreIcon,
  TrendUpIcon,
  WalletIcon,
} from '../components/admin/AdminIcons';
import { products } from '../data/market';
import {
  ARTISANS_STORAGE_KEY,
  ARTISANS_UPDATED_EVENT,
  computeArtisanFinancials,
  computeProductSalesMap,
  doesProductBelongToArtisan,
  formatCurrency,
  loadArtisans,
  loadOrders,
  loadPayouts,
  normalizePhone,
  ORDERS_STORAGE_KEY,
  ORDERS_UPDATED_EVENT,
  PAYOUTS_STORAGE_KEY,
  PAYOUTS_UPDATED_EVENT,
} from '../utils/storeData';

const ARTISAN_AUTH_KEY = 'gaza_artisan_auth_phone_v1';

const statusBadgeClass = {
  جديد: 'bg-[#FFDBCA] text-[#78350F]',
  'قيد التجهيز': 'bg-[#FDF3D7] text-[#78350F]',
  'تم التوصيل': 'bg-[#DCFCE7] text-[#166534]',
  ملغي: 'bg-[#FEE2E2] text-[#BA1A1A]',
};

function loadSavedArtisanPhone() {
  try {
    return window.sessionStorage.getItem(ARTISAN_AUTH_KEY) || '';
  } catch {
    return '';
  }
}

export default function ArtisanDashboard() {
  const [artisans, setArtisans] = useState(loadArtisans);
  const [orders, setOrders] = useState(loadOrders);
  const [payouts, setPayouts] = useState(loadPayouts);

  const [loggedPhone, setLoggedPhone] = useState(loadSavedArtisanPhone);
  const [phoneInput, setPhoneInput] = useState('');
  const [authError, setAuthError] = useState('');

  // مزامنة البيانات الحقيقية تلقائياً عند تغيير localStorage من أي تبويب أو داخل التطبيق
  useEffect(() => {
    const syncAll = () => {
      setArtisans(loadArtisans());
      setOrders(loadOrders());
      setPayouts(loadPayouts());
    };

    const handleStorage = (event) => {
      if (
        !event.key ||
        event.key === ORDERS_STORAGE_KEY ||
        event.key === ARTISANS_STORAGE_KEY ||
        event.key === PAYOUTS_STORAGE_KEY
      ) {
        syncAll();
      }
    };

    window.addEventListener('storage', handleStorage);
    window.addEventListener(ORDERS_UPDATED_EVENT, syncAll);
    window.addEventListener(ARTISANS_UPDATED_EVENT, syncAll);
    window.addEventListener(PAYOUTS_UPDATED_EVENT, syncAll);
    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener(ORDERS_UPDATED_EVENT, syncAll);
      window.removeEventListener(ARTISANS_UPDATED_EVENT, syncAll);
      window.removeEventListener(PAYOUTS_UPDATED_EVENT, syncAll);
    };
  }, []);

  const currentArtisan = useMemo(() => {
    if (!loggedPhone) return null;
    const target = normalizePhone(loggedPhone);
    return artisans.find((a) => normalizePhone(a.phone) === target) || null;
  }, [artisans, loggedPhone]);

  const myProducts = useMemo(() => {
    if (!currentArtisan) return [];
    const salesMap = computeProductSalesMap(orders);
    return products
      .filter((product) => doesProductBelongToArtisan(product, currentArtisan))
      .map((product) => ({
        ...product,
        sold: salesMap[product.id] || 0,
      }));
  }, [currentArtisan, orders]);

  const financials = useMemo(() => {
    if (!currentArtisan) return null;
    return computeArtisanFinancials(currentArtisan, orders, payouts);
  }, [currentArtisan, orders, payouts]);

  const handleLogin = (event) => {
    event.preventDefault();
    const cleaned = normalizePhone(phoneInput);
    if (!cleaned) {
      setAuthError('يرجى إدخال رقم الجوال المسجل');
      return;
    }

    const matched = artisans.find((artisan) => normalizePhone(artisan.phone) === cleaned);
    if (!matched) {
      setAuthError('رقم الجوال غير مسجل كحرفي في سوق غزة');
      return;
    }

    setLoggedPhone(matched.phone);
    setAuthError('');
    setPhoneInput('');
    try {
      window.sessionStorage.setItem(ARTISAN_AUTH_KEY, matched.phone);
    } catch {
      // تجاهل أخطاء التخزين المؤقت إن وجدت
    }
  };

  const handleLogout = () => {
    setLoggedPhone('');
    setPhoneInput('');
    setAuthError('');
    try {
      window.sessionStorage.removeItem(ARTISAN_AUTH_KEY);
    } catch {
      // تجاهل أخطاء التخزين المؤقت إن وجدت
    }
  };

  // شاشة تسجيل دخول الحرفي برقم الجوال
  if (!currentArtisan || !financials) {
    return (
      <div
        dir="rtl"
        className="min-h-screen bg-[#FFF7ED] text-on-surface font-body flex flex-col items-center justify-center p-page-margin"
      >
        <div className="w-full max-w-md bg-surface-container-low rounded-2xl shadow-warm-lg border border-outline-variant/60 p-gutter-xl flex flex-col items-center gap-gutter-md text-center">
          <Link
            to="/"
            aria-label="العودة إلى الرئيسية - سوق غزة"
            className="inline-flex items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <img
              src="/logo.png"
              alt="سوق غزة"
              className="h-[72px] w-auto object-contain"
            />
          </Link>

          <div className="flex flex-col items-center gap-1.5">
            <span
              className="w-11 h-11 rounded-full bg-[#DCFCE7] text-[#166534] flex items-center justify-center mb-1"
              aria-hidden="true"
            >
              <PhoneIcon className="w-5 h-5" />
            </span>
            <h1 className="font-headline font-bold text-headline-md text-[#78350F]">
              لوحة الحرفي
            </h1>
            <span className="inline-flex items-center px-3 py-0.5 rounded-full bg-[#FDF3D7] border border-[#B45309]/30 text-[#78350F] font-label text-label-sm">
              وضع تجريبي - Demo Mode
            </span>
            <p className="font-body text-body-sm text-on-surface-variant">
              سجّل دخولك برقم جوالك للاطلاع على منتجاتك ومبيعاتك ورصيدك
            </p>
          </div>

          <form onSubmit={handleLogin} className="w-full flex flex-col gap-gutter-sm mt-1">
            <div className="flex flex-col gap-1.5 text-start">
              <label
                htmlFor="artisan-phone-input"
                className="font-label text-label-md text-[#78350F]"
              >
                رقم الجوال
              </label>
              <input
                id="artisan-phone-input"
                type="tel"
                dir="ltr"
                autoComplete="tel"
                value={phoneInput}
                onChange={(e) => {
                  setPhoneInput(e.target.value);
                  if (authError) setAuthError('');
                }}
                placeholder="0599123401"
                className={`w-full rounded-md bg-white border px-4 py-3 font-body text-body-md text-start text-on-surface focus:outline-none focus:ring-2 transition-colors ${
                  authError
                    ? 'border-error focus:border-error focus:ring-error/20'
                    : 'border-outline-variant focus:border-[#78350F] focus:ring-[#78350F]/20'
                }`}
              />
            </div>

            {authError && (
              <p role="alert" className="font-label text-label-md text-error text-start">
                {authError}
              </p>
            )}

            <button
              type="submit"
              className="w-full mt-1 bg-[#78350F] text-white font-label text-label-lg py-3 rounded-md shadow-cta hover:bg-[#5F290B] active:scale-[0.98] transition-all cursor-pointer"
            >
              دخول إلى حسابي
            </button>
          </form>

          <div className="w-full rounded-lg bg-[#FFF7ED] border border-outline-variant/60 p-3 text-start text-label-sm text-on-surface-variant">
            <p className="font-bold text-[#78350F] mb-1">أرقام الحرفيين المسجلين في المتجر:</p>
            <ul className="space-y-0.5">
              <li>فاطمة المصري: <span dir="ltr" className="font-bold text-dark-brown">0599123401</span></li>
              <li>محمود أبو سليم: <span dir="ltr" className="font-bold text-dark-brown">0599123402</span></li>
              <li>مرسم نادية وأخواتها: <span dir="ltr" className="font-bold text-dark-brown">0599123403</span></li>
            </ul>
          </div>

          <Link
            to="/"
            className="font-label text-label-md text-on-surface-variant hover:text-[#78350F] transition-colors"
          >
            العودة إلى المتجر الرئيسي
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div dir="rtl" className="min-h-screen bg-[#FFF7ED] text-on-surface font-body flex flex-col overflow-x-clip">
      {/* شريط علوي موحد للوحة الحرفي */}
      <header className="sticky top-0 z-40 w-full bg-[#78350F] text-[#FFF7ED] shadow-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-[72px] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              to="/"
              aria-label="العودة إلى الرئيسية - سوق غزة"
              className="inline-flex items-center justify-center rounded-full bg-[#FFF7ED] p-0.5 shrink-0"
            >
              <img
                src="/logo.png"
                alt="سوق غزة"
                className="h-[46px] sm:h-[52px] w-auto object-contain"
              />
            </Link>
            <div className="min-w-0 text-start">
              <p className="font-title font-bold text-body-md text-[#FFF7ED] truncate">
                {currentArtisan.name}
              </p>
              <p className="font-body text-label-sm text-[#FFDBCA] truncate">
                {currentArtisan.craft} · {currentArtisan.city}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="hidden md:inline-flex items-center px-2.5 py-1 rounded-full bg-white/15 border border-white/25 text-[#FFF7ED] font-label text-[11px]">
              وضع تجريبي - Demo Mode
            </span>
            <Link
              to="/"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-white/10 text-[#FFF7ED] hover:bg-white/20 font-label text-label-sm transition-colors"
            >
              <StoreIcon className="w-4 h-4" />
              <span>المتجر</span>
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#FFF7ED] text-[#78350F] hover:bg-[#FFDBCA] font-label text-label-sm transition-colors cursor-pointer"
            >
              <LogoutIcon className="w-4 h-4" />
              <span>خروج</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 flex flex-col gap-gutter-lg">
        {currentArtisan.status === 'معلق' && (
          <div
            role="status"
            className="rounded-xl bg-[#FFDBCA] border border-[#B45309]/40 text-[#78350F] px-gutter-md py-3 font-label text-label-md text-start"
          >
            تنبيه: حسابك معلق حالياً من قِبل الإدارة. يمكنك متابعة بياناتك السابقة أو التواصل مع إدارة سوق غزة.
          </div>
        )}

        {/* بطاقات ملخص الحرفي */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
          <article className="bg-surface-container-low rounded-xl p-gutter-lg shadow-warm border border-outline-variant/60 flex items-center justify-between gap-3">
            <div className="flex flex-col gap-1 text-start min-w-0">
              <span className="font-label text-label-md text-on-surface-variant">منتجاتي</span>
              <span className="font-headline font-bold text-headline-md text-dark-brown tabular-nums">
                {myProducts.length}
              </span>
            </div>
            <span className="w-12 h-12 shrink-0 rounded-lg bg-[#FFDBCA] text-[#78350F] flex items-center justify-center" aria-hidden="true">
              <ProductsIcon className="w-6 h-6" />
            </span>
          </article>

          <article className="bg-surface-container-low rounded-xl p-gutter-lg shadow-warm border border-outline-variant/60 flex items-center justify-between gap-3">
            <div className="flex flex-col gap-1 text-start min-w-0">
              <span className="font-label text-label-md text-on-surface-variant">إجمالي مبيعاتي</span>
              <span dir="ltr" className="font-headline font-bold text-headline-md text-dark-brown tabular-nums text-start">
                {formatCurrency(financials.totalSales)} ₪
              </span>
            </div>
            <span className="w-12 h-12 shrink-0 rounded-lg bg-[#DCFCE7] text-[#166534] flex items-center justify-center" aria-hidden="true">
              <TrendUpIcon className="w-6 h-6" />
            </span>
          </article>

          <article className="bg-surface-container-low rounded-xl p-gutter-lg shadow-warm border border-outline-variant/60 flex items-center justify-between gap-3">
            <div className="flex flex-col gap-1 text-start min-w-0">
              <span className="font-label text-label-md text-on-surface-variant">عمولة المنصة (10%)</span>
              <span dir="ltr" className="font-headline font-bold text-headline-md text-[#B45309] tabular-nums text-start">
                {formatCurrency(financials.commission)} ₪
              </span>
            </div>
            <span className="w-12 h-12 shrink-0 rounded-lg bg-[#FDF3D7] text-[#B45309] flex items-center justify-center" aria-hidden="true">
              <PaymentsIcon className="w-6 h-6" />
            </span>
          </article>

          <article className="bg-surface-container-low rounded-xl p-gutter-lg shadow-warm border border-outline-variant/60 flex items-center justify-between gap-3">
            <div className="flex flex-col gap-1 text-start min-w-0">
              <span className="font-label text-label-md text-on-surface-variant">رصيدي المستحق</span>
              <span dir="ltr" className="font-headline font-bold text-headline-md text-[#166534] tabular-nums text-start">
                {formatCurrency(financials.amountToPay)} ₪
              </span>
            </div>
            <span className="w-12 h-12 shrink-0 rounded-lg bg-[#DCFCE7] text-[#166534] flex items-center justify-center" aria-hidden="true">
              <WalletIcon className="w-6 h-6" />
            </span>
          </article>
        </section>

        {/* تفاصيل الرصيد والمدفوعات */}
        <section className="bg-surface-container-low rounded-xl p-gutter-lg shadow-warm border border-outline-variant/60 flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md text-start">
          <div className="flex flex-col gap-1">
            <h2 className="font-title font-bold text-title-lg text-dark-brown">
              ملخص الرصيد
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant">
              صافي حصتك بعد عمولة المنصة (90%):{' '}
              <span dir="ltr" className="font-bold text-dark-brown">{formatCurrency(financials.netEarned)} ₪</span>
              {' · '}تم استلامه:{' '}
              <span dir="ltr" className="font-bold text-[#166534]">{formatCurrency(financials.paidAmount)} ₪</span>
            </p>
          </div>
          <div className="px-4 py-2 rounded-lg bg-[#FFF7ED] border border-outline-variant/60 shrink-0">
            <span className="font-label text-label-sm text-on-surface-variant block">المتبقي للتحويل</span>
            <span dir="ltr" className="font-headline font-bold text-title-lg text-[#166534] tabular-nums">
              {formatCurrency(financials.amountToPay)} ₪
            </span>
          </div>
        </section>

        {/* منتجاتي فقط */}
        <section className="bg-surface-container-low rounded-xl shadow-warm border border-outline-variant/60 overflow-hidden">
          <div className="px-gutter-lg py-gutter-md border-b border-outline-variant/50 text-start">
            <h2 className="font-title font-bold text-title-lg text-dark-brown">
              منتجاتي ({myProducts.length})
            </h2>
          </div>

          {myProducts.length === 0 ? (
            <div className="px-gutter-lg py-gutter-xl text-center text-on-surface-variant font-body text-body-sm">
              لا توجد منتجات مربوطة بحسابك حالياً في المتجر.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-md p-gutter-md sm:p-gutter-lg">
              {myProducts.map((product) => (
                <article
                  key={product.id}
                  className="rounded-xl border border-outline-variant/60 bg-surface p-3 flex items-center gap-3 text-start"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-16 h-16 rounded-lg object-cover shrink-0 border border-outline-variant/50"
                  />
                  <div className="flex-1 min-w-0 flex flex-col gap-1">
                    <h3 className="font-title font-bold text-body-sm text-dark-brown truncate">
                      {product.name}
                    </h3>
                    <span className="text-label-sm text-on-surface-variant">
                      {product.category}
                    </span>
                    <div className="flex items-center justify-between gap-2 text-label-sm pt-0.5">
                      <span dir="ltr" className="font-bold text-primary">
                        {formatCurrency(product.price)} ₪
                      </span>
                      <span className="font-bold text-[#166534]">
                        مباع: {product.sold}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* مبيعاتي والطلبات الخاصة بي فقط */}
        <section className="bg-surface-container-low rounded-xl shadow-warm border border-outline-variant/60 overflow-hidden">
          <div className="px-gutter-lg py-gutter-md border-b border-outline-variant/50 flex items-center justify-between gap-2 text-start">
            <h2 className="font-title font-bold text-title-lg text-dark-brown">
              مبيعاتي وطلباتي ({financials.relatedOrders.length})
            </h2>
            <span className="font-label text-label-sm text-on-surface-variant inline-flex items-center gap-1">
              <OrdersIcon className="w-4 h-4" />
              <span>{financials.unitsSold} قطعة مباعة</span>
            </span>
          </div>

          {financials.relatedOrders.length === 0 ? (
            <div className="px-gutter-lg py-gutter-xl text-center text-on-surface-variant font-body text-body-sm">
              لم يتم تسجيل طلبات على منتجاتك بعد.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] text-start border-collapse">
                <thead>
                  <tr className="bg-surface-container/70 border-b border-outline-variant/50 text-on-surface-variant font-label text-label-sm">
                    <th className="px-gutter-lg py-3 text-start">رقم الطلب</th>
                    <th className="px-gutter-lg py-3 text-start">المنتجات المباعة</th>
                    <th className="px-gutter-lg py-3 text-start">المدينة</th>
                    <th className="px-gutter-lg py-3 text-start">قيمة مبيعاتك</th>
                    <th className="px-gutter-lg py-3 text-start">الحالة</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/40 text-body-sm">
                  {financials.relatedOrders.map((order) => (
                    <tr key={order.orderId} className="hover:bg-surface-container/40 transition-colors">
                      <td className="px-gutter-lg py-3.5 whitespace-nowrap">
                        <div className="flex flex-col">
                          <span dir="ltr" className="font-bold text-dark-brown">{order.orderId}</span>
                          <span className="text-label-sm text-on-surface-variant">{order.date}</span>
                        </div>
                      </td>
                      <td className="px-gutter-lg py-3.5 text-on-surface">
                        {order.items.map((item) => `${item.name} × ${item.quantity}`).join('، ')}
                      </td>
                      <td className="px-gutter-lg py-3.5 text-on-surface-variant whitespace-nowrap">
                        {order.city}
                      </td>
                      <td className="px-gutter-lg py-3.5 font-bold text-[#166534] tabular-nums whitespace-nowrap">
                        <span dir="ltr">{formatCurrency(order.total)} ₪</span>
                      </td>
                      <td className="px-gutter-lg py-3.5 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full font-label text-label-sm ${
                            statusBadgeClass[order.status] || 'bg-surface-container text-dark-brown'
                          }`}
                        >
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
