import { useLocation, useNavigate } from 'react-router-dom';
import useScrollReveal from '../hooks/useScrollReveal';
import { PotteryLogoIcon } from './icons';

const quickLinks = [
  { id: 'home', label: 'الرئيسية' },
  { id: 'artisans', label: 'الحرفيون' },
  { id: 'products', label: 'المنتجات' },
  { id: 'why-us', label: 'من نحن' },
];

export default function Footer() {
  const [footerRef, isVisible] = useScrollReveal({ threshold: 0.08 });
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
      className={`bg-dark-brown text-on-dark-brown reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="max-w-6xl mx-auto px-page-margin md:px-gutter-xl py-section-lg">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl md:gap-section-sm text-start">
          {/* العمود الأول: نبذة عن سوق غزة */}
          <div className="flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <span
                className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-primary text-on-primary"
                aria-hidden="true"
              >
                <PotteryLogoIcon className="w-5 h-5" />
              </span>
              <span className="font-headline font-bold text-title-lg text-on-dark-brown">
                سوق غزة
              </span>
            </div>
            <p className="font-body text-body-sm text-primary-container text-pretty max-w-prose">
              سوق غزة منصة دافئة تضع الإنسان في قلب التجربة، مخصصة لمشاركة الفخار
              المصنوع يدوياً والتطريز الفلسطيني وأعمال خشب الزيتون والسلال المنسوجة
              من حرفيي غزة مع العالم.
            </p>
          </div>

          {/* العمود الثاني: روابط سريعة */}
          <div className="flex flex-col gap-gutter-md">
            <h3 className="font-title font-bold text-title-md text-on-dark-brown">
              روابط سريعة
            </h3>
            <ul className="flex flex-col gap-gutter-sm">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => handleLinkClick(e, link.id)}
                    className="font-body text-body-sm text-primary-container hover:text-on-dark-brown transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-container rounded-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* العمود الثالث: تواصل معنا */}
          <div className="flex flex-col gap-gutter-md">
            <h3 className="font-title font-bold text-title-md text-on-dark-brown">
              تواصل معنا
            </h3>
            <div className="flex flex-col gap-gutter-sm">
              <p className="font-body text-body-sm text-primary-container">
                البريد الإلكتروني:{' '}
                <a
                  href="mailto:hello@gazamarket.org"
                  dir="ltr"
                  className="inline-block hover:text-on-dark-brown underline-offset-4 hover:underline"
                >
                  hello@gazamarket.org
                </a>
              </p>
              <p className="font-body text-body-sm text-primary-container">
                الموقع: مدينة غزة، فلسطين
              </p>
            </div>
          </div>
        </div>

        <div className="mt-section-sm pt-gutter-lg border-t border-on-dark-brown/20 flex flex-col sm:flex-row items-center justify-between gap-gutter-sm">
          <p className="font-body text-body-sm text-primary-container">
            © سوق غزة <span dir="ltr">2026</span>
          </p>
          <p className="font-body text-body-sm text-primary-container">صُنع بعناية</p>
        </div>
      </div>
    </footer>
  );
}
