import { useMemo, useState } from 'react';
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
  ProductsIcon,
  StoreIcon,
} from '../components/admin/AdminIcons';
import AdminOrders from '../components/admin/AdminOrders';
import AdminOverview from '../components/admin/AdminOverview';
import AdminProducts from '../components/admin/AdminProducts';
import { CloseIcon, MenuIcon } from '../components/icons';
import {
  adminProducts,
  initialArtisans,
  initialOrders,
  overviewStats,
} from '../data/adminDemo';

const ADMIN_PASSWORD = '1234';
const AUTH_STORAGE_KEY = 'gaza_admin_auth_v1';

const NAV_ITEMS = [
  { id: 'overview', label: 'لوحة التحكم', Icon: DashboardIcon },
  { id: 'artisans', label: 'الحرفيين', Icon: ArtisansIcon },
  { id: 'products', label: 'المنتجات', Icon: ProductsIcon },
  { id: 'orders', label: 'الطلبات', Icon: OrdersIcon },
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

  const [artisans, setArtisans] = useState(initialArtisans);
  const [orders, setOrders] = useState(initialOrders);

  // تحديث عدد الحرفيين والطلبات في البطاقات الإحصائية عند تعديل البيانات أثناء الجلسة
  const liveStats = useMemo(() => {
    return overviewStats.map((stat) => {
      if (stat.id === 'artisans') {
        return { ...stat, value: String(artisans.length) };
      }
      if (stat.id === 'products') {
        return { ...stat, value: String(adminProducts.length) };
      }
      return stat;
    });
  }, [artisans.length]);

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
    setArtisans((prev) => [newArtisan, ...prev]);
  };

  const handleToggleArtisanStatus = (artisanId) => {
    setArtisans((prev) =>
      prev.map((artisan) =>
        artisan.id === artisanId
          ? { ...artisan, status: artisan.status === 'نشط' ? 'معلق' : 'نشط' }
          : artisan
      )
    );
  };

  const handleOrderStatusChange = (orderId, nextStatus) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, status: nextStatus } : order
      )
    );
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
          </form>

          <Link
            to="/"
            className="font-label text-label-md text-on-surface-variant hover:text-[#78350F] transition-colors mt-1"
          >
            العودة إلى المتجر الرئيسي
          </Link>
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
              className="h-[64px] w-auto object-contain"
            />
          </Link>
          <span className="font-label text-label-sm text-[#FFDBCA]">
            لوحة إدارة المتجر
          </span>
        </div>

        <nav className="flex-1 px-gutter-md py-gutter-lg flex flex-col gap-1.5 overflow-y-auto">
          {NAV_ITEMS.map(({ id, label, Icon }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleSelectTab(id)}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-label text-label-md text-start transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#FFF7ED] text-[#78350F] shadow-sm font-bold'
                    : 'text-[#FFF7ED]/90 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5 shrink-0" />
                <span>{label}</span>
              </button>
            );
          })}
        </nav>

        <div className="px-gutter-md py-gutter-md border-t border-white/15 flex flex-col gap-1.5">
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
            <span className="font-title font-bold text-body-md text-[#FFF7ED] truncate">
              {activeNav.label}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            className="w-10 h-10 rounded-lg inline-flex items-center justify-center text-[#FFF7ED] hover:bg-white/10 transition-colors cursor-pointer shrink-0"
          >
            {mobileMenuOpen ? (
              <CloseIcon className="w-6 h-6" />
            ) : (
              <MenuIcon className="w-6 h-6" />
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
              </button>
            );
          })}
        </nav>

        {/* القائمة المنسدلة للجوال */}
        {mobileMenuOpen && (
          <div className="border-t border-white/15 bg-[#662C0C] px-4 py-3 flex flex-col gap-1.5 animate-dropdown-enter">
            {NAV_ITEMS.map(({ id, label, Icon }) => {
              const isActive = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleSelectTab(id)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg font-label text-label-md text-start transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#FFF7ED] text-[#78350F] font-bold'
                      : 'text-[#FFF7ED] hover:bg-white/10'
                  }`}
                >
                  <Icon className="w-5 h-5 shrink-0" />
                  <span>{label}</span>
                </button>
              );
            })}
            <div className="h-px bg-white/15 my-1" />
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
      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 max-w-[1360px] w-full mx-auto">
        {activeTab === 'overview' && (
          <AdminOverview
            stats={liveStats}
            orders={orders}
            onNavigate={handleSelectTab}
          />
        )}
        {activeTab === 'artisans' && (
          <AdminArtisans
            artisans={artisans}
            onAddArtisan={handleAddArtisan}
            onToggleStatus={handleToggleArtisanStatus}
          />
        )}
        {activeTab === 'products' && <AdminProducts products={adminProducts} />}
        {activeTab === 'orders' && (
          <AdminOrders
            orders={orders}
            onStatusChange={handleOrderStatusChange}
          />
        )}
        {activeTab === 'analytics' && <AdminAnalytics />}
      </main>
    </div>
  );
}
