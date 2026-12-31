import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import AdminAnalytics from '../components/admin/AdminAnalytics';
import AdminArtisans from '../components/admin/AdminArtisans';
import {
  AnalyticsIcon,
  ArtisansIcon,
  DashboardIcon,
  LockIcon,
  LogoutIcon,
  OrdersIcon,
  PaymentsIcon,
  ProductsIcon,
  StoreIcon,
} from '../components/admin/AdminIcons';
import AdminOrders from '../components/admin/AdminOrders';
import AdminOverview from '../components/admin/AdminOverview';
import AdminPayments from '../components/admin/AdminPayments';
import AdminProducts from '../components/admin/AdminProducts';
import { CloseIcon, MenuIcon, WhatsAppIcon } from '../components/icons';
import { products } from '../data/market';
import {
  ARTISANS_STORAGE_KEY,
  ARTISANS_UPDATED_EVENT,
  buildOrderWhatsAppUrl,
  computeArtisanFinancials,
  computeProductSalesMap,
  formatCurrency,
  isOrderToday,
  loadArtisans,
  loadOrders,
  loadPayouts,
  markArtisanPaid,
  ORDERS_STORAGE_KEY,
  ORDERS_UPDATED_EVENT,
  PAYOUTS_STORAGE_KEY,
  PAYOUTS_UPDATED_EVENT,
  roundMoney,
  saveArtisans,
  saveOrders,
} from '../utils/storeData';

const ADMIN_PASSWORD = '1234';
const AUTH_STORAGE_KEY = 'gaza_admin_auth_v1';

const NAV_ITEMS = [
  { id: 'overview', label: 'لوحة التحكم', Icon: DashboardIcon },
  { id: 'artisans', label: 'الحرفيين', Icon: ArtisansIcon },
  { id: 'products', label: 'المنتجات', Icon: ProductsIcon },
  { id: 'orders', label: 'الطلبات', Icon: OrdersIcon },
  { id: 'payments', label: 'المدفوعات', Icon: PaymentsIcon },
  { id: 'analytics', label: 'التحليل', Icon: AnalyticsIcon },
];

function loadInitialAuth() {
  try {
    return window.sessionStorage.getItem(AUTH_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(loadInitialAuth);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');

  const [activeTab, setActiveTab] = useState('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [artisans, setArtisans] = useState(loadArtisans);
  const [orders, setOrders] = useState(loadOrders);
  const [payouts, setPayouts] = useState(loadPayouts);
  const [incomingOrderAlert, setIncomingOrderAlert] = useState(null);
  const prevOrderIdsRef = useRef(new Set(orders.map((order) => order.id)));

  // مزامنة فورية للطلبات والحرفيين والمدفوعات من localStorage
  useEffect(() => {
    const syncOrders = () => {
      const latest = loadOrders();
      const prevIds = prevOrderIdsRef.current;
      const arrived = latest.find((order) => order.status === 'جديد' && !prevIds.has(order.id));
      prevOrderIdsRef.current = new Set(latest.map((order) => order.id));
      setOrders(latest);
      if (arrived) {
        setIncomingOrderAlert(arrived);
      }
    };

    const syncArtisans = () => setArtisans(loadArtisans());
    const syncPayouts = () => setPayouts(loadPayouts());

    const handleStorage = (event) => {
      if (!event.key || event.key === ORDERS_STORAGE_KEY) syncOrders();
      if (!event.key || event.key === ARTISANS_STORAGE_KEY) syncArtisans();
      if (!event.key || event.key === PAYOUTS_STORAGE_KEY) syncPayouts();
    };

    window.addEventListener('storage', handleStorage);
    window.addEventListener(ORDERS_UPDATED_EVENT, syncOrders);
    window.addEventListener(ARTISANS_UPDATED_EVENT, syncArtisans);
    window.addEventListener(PAYOUTS_UPDATED_EVENT, syncPayouts);
    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener(ORDERS_UPDATED_EVENT, syncOrders);
      window.removeEventListener(ARTISANS_UPDATED_EVENT, syncArtisans);
      window.removeEventListener(PAYOUTS_UPDATED_EVENT, syncPayouts);
    };
  }, []);

  // عدد الطلبات الجديدة لشارة التنبيه الحمراء على "الطلبات"
  const newOrdersCount = useMemo(
    () => orders.filter((order) => order.status === 'جديد').length,
    [orders]
  );

  // حساب الإحصائيات تلقائياً من الطلبات الحقيقية فقط
  const liveStats = useMemo(() => {
    const validOrders = orders.filter((order) => order.status !== 'ملغي');
    const totalSales = roundMoney(
      validOrders.reduce((sum, order) => sum + (Number(order.total) || 0), 0)
    );
    const todayOrdersCount = orders.filter(isOrderToday).length;

    return [
      { id: 'artisans', label: 'إجمالي الحرفيين', value: String(artisans.length) },
      { id: 'products', label: 'إجمالي المنتجات', value: String(products.length) },
      { id: 'sales', label: 'إجمالي المبيعات', value: `${formatCurrency(totalSales)} شيكل` },
      { id: 'ordersToday', label: 'الطلبات اليوم', value: String(todayOrdersCount) },
    ];
  }, [artisans.length, orders]);

  // إثراء الحرفيين بالمبيعات الحقيقية وعدد المنتجات الحقيقي
  const enrichedArtisans = useMemo(() => {
    return artisans.map((artisan) => {
      const fin = computeArtisanFinancials(artisan, orders, payouts);
      return {
        ...artisan,
        productsCount: fin.productsCount,
        totalSales: fin.totalSales,
      };
    });
  }, [artisans, orders, payouts]);

  // إثراء المنتجات بالمبيعات الحقيقية من الطلبات
  const liveProducts = useMemo(() => {
    const salesMap = computeProductSalesMap(orders);
    return products.map((product) => {
      const sold = salesMap[product.id] || 0;
      const baseStock = 30;
      return {
        ...product,
        sold,
        stock: Math.max(0, baseStock - sold),
      };
    });
  }, [orders]);

  const handleLoginSubmit = (event) => {
    event.preventDefault();
    if (password.trim() === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      setAuthError('');
      setPassword('');
      try {
        window.sessionStorage.setItem(AUTH_STORAGE_KEY, 'true');
      } catch {
        // تجاهل أخطاء التخزين المؤقت إن وجدت
      }
    } else {
      setAuthError('كلمة مرور خاطئة');
    }
  };

  const handleDemoLogin = () => {
    setIsAuthenticated(true);
    setAuthError('');
    setPassword('');
    try {
      window.sessionStorage.setItem(AUTH_STORAGE_KEY, 'true');
    } catch {
      // تجاهل أخطاء التخزين المؤقت إن وجدت
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setPassword('');
    setAuthError('');
    setMobileMenuOpen(false);
    try {
      window.sessionStorage.removeItem(AUTH_STORAGE_KEY);
    } catch {
      // تجاهل أخطاء التخزين المؤقت إن وجدت
    }
  };

  const handleAddArtisan = (newArtisan) => {
    const next = [newArtisan, ...artisans];
    setArtisans(next);
    saveArtisans(next);
  };

  const handleToggleArtisanStatus = (artisanId) => {
    const next = artisans.map((artisan) =>
      artisan.id === artisanId
        ? { ...artisan, status: artisan.status === 'نشط' ? 'معلق' : 'نشط' }
        : artisan
    );
    setArtisans(next);
    saveArtisans(next);
  };

  const handleOrderStatusChange = (orderId, nextStatus) => {
    const next = orders.map((order) =>
      order.id === orderId ? { ...order, status: nextStatus } : order
    );
    prevOrderIdsRef.current = new Set(next.map((order) => order.id));
    setOrders(next);
    saveOrders(next);
  };

  const handleMarkArtisanPaid = (artisanId, amountToPay) => {
    const nextPayouts = markArtisanPaid(artisanId, amountToPay);
    setPayouts(nextPayouts);
  };

  const handleSelectTab = (tabId) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
  };

  const activeNav = NAV_ITEMS.find((item) => item.id === activeTab) || NAV_ITEMS[0];

  // شاشة تسجيل الدخول المحمية بكلمة مرور
  if (!isAuthenticated) {
    return (
      <div
        dir="rtl"
        className="min-h-screen bg-[#FFF7ED] text-on-surface font-body flex flex-col items-center justify-center p-page-margin"
      >
        <div className="w-full max-w-md bg-surface-container-low rounded-2xl shadow-warm-lg border border-outline-variant/60 p-gutter-xl flex flex-col items-center gap-gutter-md text-center">
          <Link
            to="/"
            aria-label="العودة إلى الرئيسية - سوق غزة"
            className="inline-flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-full"
          >
            <img
              src="/logo.png"
              alt="سوق غزة"
              className="h-[72px] w-auto object-contain"
            />
          </Link>

          <div className="flex flex-col items-center gap-1.5">
            <span
              className="w-11 h-11 rounded-full bg-[#FFDBCA] text-[#78350F] flex items-center justify-center mb-1"
              aria-hidden="true"
            >
              <LockIcon className="w-5 h-5" />
            </span>
            <h1 className="font-headline font-bold text-headline-md text-[#78350F]">
              لوحة تحكم الإدارة
            </h1>
            <span className="inline-flex items-center px-3 py-0.5 rounded-full bg-[#FDF3D7] border border-[#B45309]/30 text-[#78350F] font-label text-label-sm">
              وضع تجريبي - Demo Mode
            </span>
            <p className="font-body text-body-sm text-on-surface-variant">
              أدخل كلمة المرور للوصول إلى إدارة سوق غزة
            </p>
          </div>

          <form onSubmit={handleLoginSubmit} className="w-full flex flex-col gap-gutter-sm mt-1">
            <div className="flex flex-col gap-1.5 text-start">
              <label
                htmlFor="admin-password-input"
                className="font-label text-label-md text-[#78350F]"
              >
                كلمة المرور
              </label>
              <input
                id="admin-password-input"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (authError) setAuthError('');
                }}
                placeholder="أدخل كلمة المرور"
                className={`w-full rounded-md bg-white border px-4 py-3 font-body text-body-md text-on-surface focus:outline-none focus:ring-2 transition-colors ${
                  authError
                    ? 'border-error focus:border-error focus:ring-error/20'
                    : 'border-outline-variant focus:border-[#78350F] focus:ring-[#78350F]/20'
                }`}
              />
            </div>

            {authError && (
              <p
                role="alert"
                className="font-label text-label-md text-error text-start"
              >
                {authError}
              </p>
            )}

            <button
              type="submit"
              className="w-full mt-1 bg-[#78350F] text-white font-label text-label-lg py-3 rounded-md shadow-cta hover:bg-[#5F290B] active:scale-[0.98] transition-all cursor-pointer"
            >
              دخول
            </button>

            <button
              type="button"
              onClick={handleDemoLogin}
              className="w-full bg-[#166534] text-white font-label text-label-md py-2.5 rounded-md shadow-sm hover:opacity-90 active:scale-[0.98] transition-all cursor-pointer"
            >
              دخول تجريبي - Demo Login
            </button>
          </form>

          <div className="flex items-center gap-4 text-label-md">
            <Link
              to="/"
              className="font-label text-on-surface-variant hover:text-[#78350F] transition-colors"
            >
              العودة للمتجر
            </Link>
            <span className="text-outline-variant">|</span>
            <Link
              to="/artisan"
              className="font-label text-[#166534] hover:text-[#78350F] transition-colors"
            >
              لوحة الحرفي
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div dir="rtl" className="min-h-screen bg-[#FFF7ED] text-on-surface font-body flex flex-col lg:flex-row overflow-x-clip">
      {/* الشريط الجانبي لسطح المكتب */}
      <aside
        aria-label="قائمة لوحة التحكم"
        className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 bg-[#78350F] text-[#FFF7ED] sticky top-0 h-screen"
      >
        <div className="px-gutter-lg pt-gutter-xl pb-gutter-lg border-b border-white/15 flex flex-col items-center gap-2">
          <Link
            to="/"
            aria-label="العودة إلى الرئيسية - سوق غزة"
            className="inline-flex items-center justify-center rounded-full bg-[#FFF7ED] p-1 shadow-sm hover:scale-105 transition-transform"
          >
            <img
              src="/logo.png"
              alt="سوق غزة"
              className="h-[64px] w-[64px] rounded-full object-contain"
            />
          </Link>
          <span className="font-label text-label-sm text-[#FFDBCA]">
            لوحة إدارة المتجر
          </span>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-white/15 border border-white/25 text-[#FFF7ED] font-label text-[11px]">
            وضع تجريبي - Demo Mode
          </span>
        </div>

        <nav className="flex-1 px-gutter-md py-gutter-lg flex flex-col gap-1.5 overflow-y-auto">
          {NAV_ITEMS.map(({ id, label, Icon }) => {
            const isActive = activeTab === id;
            const showRedBadge = id === 'orders' && newOrdersCount > 0;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleSelectTab(id)}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full flex items-center justify-between gap-2 px-4 py-3 rounded-lg font-label text-label-md text-start transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#FFF7ED] text-[#78350F] shadow-sm font-bold'
                    : 'text-[#FFF7ED]/90 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-3 min-w-0">
                  <Icon className="w-5 h-5 shrink-0" />
                  <span className="truncate">{label}</span>
                </span>
                {showRedBadge && (
                  <span
                    aria-label={`${newOrdersCount} طلبات جديدة`}
                    className="min-w-[22px] h-[22px] px-1.5 rounded-full bg-red-600 text-white text-[11px] font-bold flex items-center justify-center tabular-nums shrink-0"
                  >
                    {newOrdersCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="px-gutter-md py-gutter-md border-t border-white/15 flex flex-col gap-1.5">
          <Link
            to="/artisan"
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg font-label text-label-md text-[#FFF7ED]/90 hover:bg-white/10 hover:text-white transition-colors"
          >
            <ArtisansIcon className="w-5 h-5 shrink-0" />
            <span>لوحة الحرفي</span>
          </Link>
          <Link
            to="/"
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg font-label text-label-md text-[#FFF7ED]/90 hover:bg-white/10 hover:text-white transition-colors"
          >
            <StoreIcon className="w-5 h-5 shrink-0" />
            <span>العودة للمتجر</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg font-label text-label-md text-[#FFDBCA] hover:bg-white/10 hover:text-white transition-colors cursor-pointer text-start"
          >
            <LogoutIcon className="w-5 h-5 shrink-0" />
            <span>تسجيل الخروج</span>
          </button>
        </div>
      </aside>

      {/* الشريط العلوي للجوال والأجهزة اللوحية الصغيرة */}
      <header className="lg:hidden sticky top-0 z-40 w-full bg-[#78350F] text-[#FFF7ED] shadow-md">
        <div className="px-4 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <Link
              to="/"
              aria-label="العودة إلى الرئيسية - سوق غزة"
              className="inline-flex items-center justify-center rounded-full bg-[#FFF7ED] p-0.5 shrink-0"
            >
              <img
                src="/logo.png"
                alt="سوق غزة"
                className="h-[46px] w-auto object-contain"
              />
            </Link>
            <div className="min-w-0 text-start">
              <span className="block font-title font-bold text-body-md text-[#FFF7ED] truncate leading-tight">
                {activeNav.label}
              </span>
              <span className="inline-flex items-center mt-0.5 px-2 py-0.2 rounded-full bg-white/15 text-[#FFDBCA] font-label text-[10px] leading-tight">
                وضع تجريبي - Demo Mode
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            className="relative w-10 h-10 rounded-lg inline-flex items-center justify-center text-[#FFF7ED] hover:bg-white/10 transition-colors cursor-pointer shrink-0"
          >
            {mobileMenuOpen ? (
              <CloseIcon className="w-6 h-6" />
            ) : (
              <MenuIcon className="w-6 h-6" />
            )}
            {!mobileMenuOpen && newOrdersCount > 0 && (
              <span className="absolute top-1 end-1 w-2.5 h-2.5 rounded-full bg-red-600 ring-2 ring-[#78350F]" />
            )}
          </button>
        </div>

        {/* شريط تنقل أفقي سريع للجوال */}
        <nav
          aria-label="أقسام لوحة التحكم"
          className="flex items-center gap-1.5 overflow-x-auto px-3 pb-2.5 no-scrollbar"
        >
          {NAV_ITEMS.map(({ id, label, Icon }) => {
            const isActive = activeTab === id;
            const showRedBadge = id === 'orders' && newOrdersCount > 0;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleSelectTab(id)}
                aria-current={isActive ? 'page' : undefined}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-label text-label-sm whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#FFF7ED] text-[#78350F] font-bold'
                    : 'bg-white/10 text-[#FFF7ED] hover:bg-white/20'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{label}</span>
                {showRedBadge && (
                  <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-red-600 text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                    {newOrdersCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* القائمة المنسدلة للجوال */}
        {mobileMenuOpen && (
          <div className="border-t border-white/15 bg-[#662C0C] px-4 py-3 flex flex-col gap-1.5 animate-dropdown-enter">
            {NAV_ITEMS.map(({ id, label, Icon }) => {
              const isActive = activeTab === id;
              const showRedBadge = id === 'orders' && newOrdersCount > 0;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleSelectTab(id)}
                  className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg font-label text-label-md text-start transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#FFF7ED] text-[#78350F] font-bold'
                      : 'text-[#FFF7ED] hover:bg-white/10'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="w-5 h-5 shrink-0" />
                    <span>{label}</span>
                  </span>
                  {showRedBadge && (
                    <span className="min-w-[22px] h-[22px] px-1.5 rounded-full bg-red-600 text-white text-[11px] font-bold flex items-center justify-center tabular-nums">
                      {newOrdersCount}
                    </span>
                  )}
                </button>
              );
            })}
            <div className="h-px bg-white/15 my-1" />
            <Link
              to="/artisan"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg font-label text-label-md text-[#FFF7ED]/90 hover:bg-white/10"
            >
              <ArtisansIcon className="w-5 h-5 shrink-0" />
              <span>لوحة الحرفي</span>
            </Link>
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg font-label text-label-md text-[#FFF7ED]/90 hover:bg-white/10"
            >
              <StoreIcon className="w-5 h-5 shrink-0" />
              <span>العودة للمتجر</span>
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg font-label text-label-md text-[#FFDBCA] hover:bg-white/10 text-start cursor-pointer"
            >
              <LogoutIcon className="w-5 h-5 shrink-0" />
              <span>تسجيل الخروج</span>
            </button>
          </div>
        )}
      </header>

      {/* المحتوى الرئيسي للوحة التحكم */}
      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 max-w-[1360px] w-full mx-auto flex flex-col gap-gutter-md">
        {/* تنبيه فوري عند وصول طلب جديد مع زر واتساب */}
        {incomingOrderAlert && (
          <div
            role="status"
            className="animate-dropdown-enter rounded-xl bg-[#DCFCE7] border border-[#166534]/30 px-gutter-md py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-start"
          >
            <div className="text-body-sm text-[#166534]">
              <span className="font-bold">طلب جديد وصل! </span>
              <span dir="ltr" className="font-bold">{incomingOrderAlert.id}</span>
              {' — '}
              <span>{incomingOrderAlert.customer}</span>
              {' · '}
              <span dir="ltr" className="font-bold">{formatCurrency(incomingOrderAlert.total)} ₪</span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <a
                href={buildOrderWhatsAppUrl(incomingOrderAlert)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#166534] text-white font-label text-label-sm hover:opacity-90"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>إرسال واتساب</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  handleSelectTab('orders');
                  setIncomingOrderAlert(null);
                }}
                className="px-3 py-1.5 rounded-md bg-white text-[#78350F] border border-outline-variant font-label text-label-sm hover:bg-surface cursor-pointer"
              >
                عرض الطلب
              </button>
              <button
                type="button"
                onClick={() => setIncomingOrderAlert(null)}
                aria-label="إغلاق التنبيه"
                className="p-1.5 rounded-md text-[#166534] hover:bg-black/5 cursor-pointer"
              >
                <CloseIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {activeTab === 'overview' && (
          <AdminOverview
            stats={liveStats}
            orders={orders}
            onNavigate={handleSelectTab}
          />
        )}
        {activeTab === 'artisans' && (
          <AdminArtisans
            artisans={enrichedArtisans}
            onAddArtisan={handleAddArtisan}
            onToggleStatus={handleToggleArtisanStatus}
          />
        )}
        {activeTab === 'products' && <AdminProducts products={liveProducts} />}
        {activeTab === 'orders' && (
          <AdminOrders
            orders={orders}
            onStatusChange={handleOrderStatusChange}
          />
        )}
        {activeTab === 'payments' && (
          <AdminPayments
            artisans={artisans}
            orders={orders}
            payouts={payouts}
            onMarkPaid={handleMarkArtisanPaid}
          />
        )}
        {activeTab === 'analytics' && <AdminAnalytics orders={orders} />}
      </main>
    </div>
  );
}
