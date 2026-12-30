import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLocation, useNavigate } from 'react-router-dom';
import { CartIcon, CloseIcon, MenuIcon, PotteryLogoIcon } from './icons';
import MiniCartDropdown from './MiniCartDropdown';

// روابط التنقل الرئيسية
const navLinks = [
  { id: 'home', label: 'الرئيسية' },
  { id: 'artisans', label: 'الحرفيون' },
  { id: 'products', label: 'المنتجات' },
  { id: 'why-us', label: 'من نحن' },
];

export default function Header({
  cartItems,
  cartCount,
  cartBump,
  isCartOpen,
  onToggleCart,
  onCloseCart,
  onRemoveItem,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const cartContainerRef = useRef(null);
  const dropdownRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  // إغلاق قائمة الجوال عند تغيير المسار
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // إغلاق السلة المصغرة عند النقر خارجها أو الضغط على Escape
  useEffect(() => {
    if (!isCartOpen) {
      return undefined;
    }

    const handleOutsideClick = (event) => {
      const clickedButton =
        cartContainerRef.current &&
        cartContainerRef.current.contains(event.target);
      const clickedDropdown =
        dropdownRef.current && dropdownRef.current.contains(event.target);
      if (!clickedButton && !clickedDropdown) {
        onCloseCart();
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onCloseCart();
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('touchstart', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('touchstart', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isCartOpen, onCloseCart]);

  // التمرير السلس للأقسام سواء من الصفحة الرئيسية أو من صفحة متجر الحرفي
  const handleNavClick = (event, sectionId) => {
    event.preventDefault();
    setActiveSection(sectionId);
    setMobileMenuOpen(false);
    onCloseCart();

    const scrollToTarget = () => {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    if (location.pathname !== '/') {
      navigate('/');
      window.setTimeout(scrollToTarget, 80);
    } else {
      scrollToTarget();
    }
  };

  return (
    <header className="animate-header-enter sticky top-0 z-30 bg-surface border-b border-outline-variant/60">
      <div className="max-w-6xl mx-auto px-page-margin md:px-gutter-xl py-gutter-sm md:py-gutter-md flex items-center justify-between gap-gutter-xs sm:gap-gutter-sm">
        {/* الشعار */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, 'home')}
          className="flex items-center gap-gutter-xs sm:gap-gutter-sm shrink-0 group focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-md"
        >
          <span
            className="inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-md bg-primary-container text-dark-brown transition-transform duration-200 group-hover:scale-105"
            aria-hidden="true"
          >
            <PotteryLogoIcon className="w-5 h-5" />
          </span>
          <span className="font-headline font-bold text-title-md text-dark-brown whitespace-nowrap">
            سوق غزة
          </span>
        </a>

        {/* قائمة التنقل لسطح المكتب */}
        <nav aria-label="التنقل الرئيسي" className="hidden md:flex items-center gap-gutter-lg">
          {navLinks.map((link) => {
            const isActive = location.pathname === '/' && activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleNavClick(e, link.id)}
                className={`font-label text-label-lg transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary rounded-sm ${
                  isActive
                    ? 'text-primary hover:text-dark-brown'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* إجراءات الرأس */}
        <div className="flex items-center gap-gutter-xs sm:gap-gutter-sm shrink-0">
          {/* زر السلة مع قائمة السلة المصغرة */}
          <div ref={cartContainerRef} className="relative">
            <button
              type="button"
              onClick={onToggleCart}
              aria-label={`سلة التسوق، عدد المنتجات ${cartCount}`}
              aria-expanded={isCartOpen}
              aria-haspopup="dialog"
              className="relative inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-md bg-surface-container-low text-dark-brown border border-outline-variant/80 hover:bg-surface-container transition-colors duration-state-change ease-state-change cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <CartIcon className="w-5 h-5" />
              {cartCount > 0 && (
                <span
                  key={cartBump ? `bump-${cartCount}` : `count-${cartCount}`}
                  dir="ltr"
                  className={`absolute -top-1.5 -end-1.5 min-w-5 h-5 px-1 rounded-full bg-primary text-on-primary font-label text-label-sm flex items-center justify-center tabular-nums ${
                    cartBump ? 'animate-cart-bump' : ''
                  }`}
                >
                  {cartCount}
                </span>
              )}
            </button>

            {isCartOpen &&
              createPortal(
                <MiniCartDropdown
                  dropdownRef={dropdownRef}
                  items={cartItems}
                  onRemove={onRemoveItem}
                  onClose={onCloseCart}
                />,
                document.body
              )}
          </div>

          {/* زر انضم كحرفي */}
          <a
            href="#join-artisan"
            onClick={(e) => handleNavClick(e, 'join-artisan')}
            className="inline-flex items-center justify-center bg-primary text-on-primary font-label text-label-md px-3 sm:px-6 py-2 sm:py-3 min-h-9 sm:min-h-10 rounded-md shadow-cta hover:bg-dark-brown transition-colors duration-state-change ease-state-change whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <span>انضم كحرفي</span>
          </a>

          {/* زر قائمة الجوال */}
          <button
            type="button"
            onClick={() => {
              onCloseCart();
              setMobileMenuOpen((prev) => !prev);
            }}
            aria-label={mobileMenuOpen ? 'إغلاق قائمة التنقل' : 'فتح قائمة التنقل'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-md bg-surface-container-low text-dark-brown border border-outline-variant/80 hover:bg-surface-container transition-colors duration-state-change ease-state-change cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {mobileMenuOpen ? <CloseIcon className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* قائمة التنقل للجوال */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="التنقل عبر الجوال"
          className="animate-dropdown-enter md:hidden border-t border-outline-variant/60 bg-surface-container-low px-page-margin py-gutter-md"
        >
          <div className="flex flex-col gap-gutter-sm">
            {navLinks.map((link) => {
              const isActive = location.pathname === '/' && activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => handleNavClick(e, link.id)}
                  className={`px-gutter-md py-gutter-sm rounded-md font-label text-label-lg transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    isActive
                      ? 'bg-secondary-container text-primary'
                      : 'text-on-surface hover:bg-surface-container'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
