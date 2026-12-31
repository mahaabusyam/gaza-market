import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import ArtisansSection from './components/ArtisansSection';
import CartToast from './components/CartToast';
import Footer from './components/Footer';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductsSection from './components/ProductsSection';
import WhyUs from './components/WhyUs';
import { artisans, products } from './data/market';
import ArtisanShop from './pages/ArtisanShop';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import JoinArtisanPage from './pages/JoinArtisanPage';

const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));
const ArtisanDashboard = lazy(() => import('./pages/ArtisanDashboard'));

function DashboardLoader() {
  return (
    <div dir="rtl" className="min-h-screen bg-[#FFF7ED] flex items-center justify-center p-6">
      <div className="flex flex-col items-center gap-3">
        <img src="/logo.png" alt="سوق غزة" className="h-[56px] w-auto object-contain animate-pulse" />
        <span className="font-label text-label-md text-[#78350F]">جاري التحميل...</span>
      </div>
    </div>
  );
}

const CART_STORAGE_KEY = 'gaza_market_cart_v2';

// قراءة السلة المحفوظة من localStorage بأمان ومطابقتها مع قائمة المنتجات الحالية
function loadInitialCart() {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed
      .filter(
        (entry) =>
          entry &&
          entry.product &&
          typeof entry.product.id === 'number' &&
          typeof entry.quantity === 'number' &&
          entry.quantity > 0
      )
      .map((entry) => {
        const latest = products.find((p) => p.id === entry.product.id);
        return latest ? { product: latest, quantity: entry.quantity } : null;
      })
      .filter(Boolean);
  } catch {
    return [];
  }
}

// الصفحة الرئيسية لسوق غزة مع دعم التمرير المباشر نحو قسم المنتجات عند العودة من السلة
function HomePage({ onAdd }) {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace('#', '');
      window.setTimeout(() => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    }
  }, [hash]);

  return (
    <>
      <Hero />
      <ArtisansSection artisans={artisans} />
      <ProductsSection products={products} onAdd={onAdd} />
      <WhyUs />
    </>
  );
}

export default function App() {
  const [cartItems, setCartItems] = useState(loadInitialCart);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [cartBump, setCartBump] = useState(false);
  const toastTimerRef = useRef(null);
  const bumpTimerRef = useRef(null);

  // حفظ السلة تلقائياً في localStorage عند أي تغيير
  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // تجاهل أخطاء مساحة التخزين إن وجدت
    }
  }, [cartItems]);

  // إجمالي عدد القطع في السلة
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // تنظيف المؤقتات عند إغلاق المكون
  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
      if (bumpTimerRef.current) {
        window.clearTimeout(bumpTimerRef.current);
      }
    };
  }, []);

  // إضافة منتج إلى السلة مع فتح القائمة المصغرة وتشغيل الارتداد والإشعار
  const handleAddToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });

    setIsCartOpen(true);
    setToast({ id: Date.now() });

    // تشغيل حركة ارتداد شارة العداد (scale 1 -> 1.4 -> 1)
    setCartBump(false);
    window.requestAnimationFrame(() => {
      setCartBump(true);
    });

    if (bumpTimerRef.current) {
      window.clearTimeout(bumpTimerRef.current);
    }
    bumpTimerRef.current = window.setTimeout(() => {
      setCartBump(false);
    }, 440);

    // إظهار الإشعار لمدة ثانيتين
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 2000);
  };

  // تحديث كمية منتج في السلة (+ / -)
  const handleUpdateQuantity = useCallback((productId, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  // إزالة منتج من السلة
  const handleRemoveFromCart = useCallback((productId) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  }, []);

  // إفراغ السلة بعد تأكيد الطلب
  const handleClearCart = useCallback(() => {
    setCartItems([]);
    setIsCartOpen(false);
  }, []);

  const handleToggleCart = useCallback(() => {
    setIsCartOpen((prev) => !prev);
  }, []);

  const handleCloseCart = useCallback(() => {
    setIsCartOpen(false);
  }, []);

  return (
    <BrowserRouter>
      <AppContent
        cartItems={cartItems}
        cartCount={cartCount}
        cartBump={cartBump}
        isCartOpen={isCartOpen}
        toast={toast}
        onToggleCart={handleToggleCart}
        onCloseCart={handleCloseCart}
        onRemoveFromCart={handleRemoveFromCart}
        onUpdateQuantity={handleUpdateQuantity}
        onAddToCart={handleAddToCart}
        onClearCart={handleClearCart}
      />
    </BrowserRouter>
  );
}

function AppContent({
  cartItems,
  cartCount,
  cartBump,
  isCartOpen,
  toast,
  onToggleCart,
  onCloseCart,
  onRemoveFromCart,
  onUpdateQuantity,
  onAddToCart,
  onClearCart,
}) {
  const { pathname } = useLocation();
  const isAdminRoute = pathname.startsWith('/admin');
  const isArtisanDashboardRoute = pathname === '/artisan' || pathname === '/artisan/';

  if (isAdminRoute) {
    return (
      <Suspense fallback={<DashboardLoader />}>
        <Routes>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/*" element={<Navigate to="/admin" replace />} />
        </Routes>
      </Suspense>
    );
  }

  if (isArtisanDashboardRoute) {
    return (
      <Suspense fallback={<DashboardLoader />}>
        <Routes>
          <Route path="/artisan" element={<ArtisanDashboard />} />
          <Route path="/artisan/" element={<ArtisanDashboard />} />
        </Routes>
      </Suspense>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body">
      <Header
        cartItems={cartItems}
        cartCount={cartCount}
        cartBump={cartBump}
        isCartOpen={isCartOpen}
        onToggleCart={onToggleCart}
        onCloseCart={onCloseCart}
        onRemoveItem={onRemoveFromCart}
      />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage onAdd={onAddToCart} />} />
          <Route
            path="/artisan/:id"
            element={<ArtisanShop onAdd={onAddToCart} />}
          />
          <Route
            path="/cart"
            element={
              <CartPage
                items={cartItems}
                onUpdateQuantity={onUpdateQuantity}
                onRemove={onRemoveFromCart}
              />
            }
          />
          <Route
            path="/checkout"
            element={
              <CheckoutPage items={cartItems} onClearCart={onClearCart} />
            }
          />
          <Route path="/join-artisan" element={<JoinArtisanPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />
      <CartToast toast={toast} />
    </div>
  );
}
