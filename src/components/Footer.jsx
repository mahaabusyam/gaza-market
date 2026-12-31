import { useLocation, useNavigate } from 'react-router-dom';
import useScrollReveal from '../hooks/useScrollReveal';
import { WhatsAppIcon } from './icons';

const quickLinks = [
  { id: 'home', label: 'الرئيسية' },
  { id: 'artisans', label: 'الحرفيون' },
  { id: 'products', label: 'المنتجات' },
  { id: 'why-us', label: 'من نحن' },
];

export default function Footer() {
  const [footerRef, isVisible] = useScrollReveal({ threshold: 0 });
  const location = useLocation();
  const navigate = useNavigate();

  const handleLinkClick = (event, sectionId) => {
    event.preventDefault();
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
    <footer
      id="join-artisan"
      ref={footerRef}
      className={`w-full max-w-full overflow-x-hidden box-border m-0 bg-dark-brown text-on-dark-brown reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="w-full max-w-6xl mx-auto px-[16px] py-[24px] min-[641px]:px-page-margin md:px-gutter-xl min-[641px]:py-section-lg box-border">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[16px] min-[641px]:gap-gutter-xl md:gap-section-sm text-center min-[641px]:text-start leading-[1.6]">
          {/* العمود الأول: نبذة عن سوق غزة */}
          <div className="flex flex-col items-center min-[641px]:items-start gap-2.5 min-[641px]:gap-gutter-md">
            <a
              href="#home"
              onClick={(e) => handleLinkClick(e, 'home')}
              aria-label="سوق غزة - الصفحة الرئيسية"
              className="self-center inline-flex items-center justify-center group focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-container rounded-full"
            >
              <img
                src="/logo.png"
                alt="سوق غزة"
                className="h-[60px] md:h-[72px] w-auto object-contain rounded-full transition-transform duration-200 ease-out md:group-hover:scale-105"
              />
            </a>
            <p className="font-body text-body-sm text-primary-container text-pretty max-w-prose leading-[1.6]">
              سوق غزة منصة دافئة تضع الإنسان في قلب التجربة، مخصصة لمشاركة الفخار
              المصنوع يدوياً والتطريز الفلسطيني وأعمال خشب الزيتون والسلال المنسوجة
              من حرفيي غزة — مشروع تجريبي - Demo.
            </p>
          </div>

          {/* العمود الثاني: روابط سريعة (2x2 على الجوال، قائمة عمودية على سطح المكتب) */}
          <div className="flex flex-col items-center min-[641px]:items-start gap-2.5 min-[641px]:gap-gutter-md">
            <h3 className="font-title font-bold text-title-md text-on-dark-brown">
              روابط سريعة
            </h3>
            <ul className="w-full max-w-[260px] min-[641px]:max-w-none grid grid-cols-2 gap-[8px] min-[641px]:flex min-[641px]:flex-col min-[641px]:gap-gutter-sm">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => handleLinkClick(e, link.id)}
                    className="font-body text-body-sm text-primary-container hover:text-on-dark-brown leading-[1.6] transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-container rounded-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* العمود الثالث: تواصل معنا */}
          <div className="flex flex-col items-center min-[641px]:items-start gap-2.5 min-[641px]:gap-gutter-md">
            <h3 className="font-title font-bold text-title-md text-on-dark-brown">
              تواصل معنا
            </h3>
            <div className="flex flex-col items-center min-[641px]:items-start gap-2 min-[641px]:gap-gutter-sm leading-[1.6]">
              <p className="font-body text-body-sm text-primary-container leading-[1.6]">
                البريد الإلكتروني:{' '}
                <a
                  href="mailto:hello@gazamarket.org"
                  dir="ltr"
                  className="inline-block hover:text-on-dark-brown underline-offset-4 hover:underline"
                >
                  hello@gazamarket.org
                </a>
              </p>
              <p className="font-body text-body-sm text-primary-container leading-[1.6]">
                الموقع: مدينة غزة، فلسطين
              </p>
              <a
                href="https://wa.me/970590000000"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1EBE5D] text-white font-label text-label-md px-4 py-2.5 rounded-md shadow-sm active:scale-[0.97] transition-all duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>تواصل واتساب</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-[16px] pt-[16px] min-[641px]:mt-section-sm min-[641px]:pt-gutter-lg border-t border-on-dark-brown/20 flex flex-col sm:flex-row items-center justify-between gap-2 min-[641px]:gap-gutter-sm text-center min-[641px]:text-start">
          <p className="font-body text-body-sm text-primary-container leading-[1.6]">
            © سوق غزة <span dir="ltr">{new Date().getFullYear()}</span>
          </p>
          <p className="font-body text-body-sm text-primary-container leading-[1.6]">
            صُنع بعناية
          </p>
        </div>
      </div>
    </footer>
  );
}
