import { useCallback, useEffect, useRef, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import ArtisansSection from './components/ArtisansSection';
import CartToast from './components/CartToast';
import Footer from './components/Footer';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductsSection from './components/ProductsSection';
import WhyUs from './components/WhyUs';
import { artisans, products } from './data/market';
import ArtisanShop from './pages/ArtisanShop';

// الصفحة الرئيسية لسوق غزة
function HomePage({ onAdd }) {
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
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [cartBump, setCartBump] = useState(false);
  const toastTimerRef = useRef(null);
  const bumpTimerRef = useRef(null);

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

  // إزالة منتج من السلة
  const handleRemoveFromCart = useCallback((productId) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  }, []);

  const handleToggleCart = useCallback(() => {
    setIsCartOpen((prev) => !prev);
  }, []);

  const handleCloseCart = useCallback(() => {
    setIsCartOpen(false);
  }, []);

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body">
        <Header
          cartItems={cartItems}
          cartCount={cartCount}
          cartBump={cartBump}
          isCartOpen={isCartOpen}
          onToggleCart={handleToggleCart}
          onCloseCart={handleCloseCart}
          onRemoveItem={handleRemoveFromCart}
        />

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage onAdd={handleAddToCart} />} />
            <Route
              path="/artisan/:id"
              element={<ArtisanShop onAdd={handleAddToCart} />}
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <Footer />
        <CartToast toast={toast} />
      </div>
    </BrowserRouter>
  );
}
