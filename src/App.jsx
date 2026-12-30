import { useEffect, useRef, useState } from 'react';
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
  const [cartCount, setCartCount] = useState(0);
  const [toast, setToast] = useState(null);
  const [cartBump, setCartBump] = useState(false);
  const toastTimerRef = useRef(null);
  const bumpTimerRef = useRef(null);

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

  // إضافة منتج إلى السلة مع تشغيل حركة أيقونة السلة وإظهار الإشعار
  const handleAddToCart = (product) => {
    setCartCount((prev) => prev + 1);
    setToast({ id: Date.now(), productName: product.name });

    // إعادة تشغيل حركة التكبير على أيقونة السلة
    setCartBump(false);
    window.requestAnimationFrame(() => {
      setCartBump(true);
    });

    if (bumpTimerRef.current) {
      window.clearTimeout(bumpTimerRef.current);
    }
    bumpTimerRef.current = window.setTimeout(() => {
      setCartBump(false);
    }, 380);

    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 2800);
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body">
        <Header cartCount={cartCount} cartBump={cartBump} />

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage onAdd={handleAddToCart} />} />
            <Route path="/artisan/:id" element={<ArtisanShop onAdd={handleAddToCart} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <Footer />
        <CartToast toast={toast} />
      </div>
    </BrowserRouter>
  );
}
