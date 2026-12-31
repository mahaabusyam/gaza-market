import heroImage from '../assets/images/gaza_handicrafts_hero_1798702981240.webp';

export default function Hero() {
  const scrollToSection = (event, id) => {
    event.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      className="max-w-6xl mx-auto px-page-margin md:px-gutter-xl pt-gutter-xl pb-section-sm md:py-section-lg"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-gutter-xl">
        {/* نص القسم الرئيسي (البداية في اتجاه RTL) */}
        <div className="lg:col-span-6 flex flex-col items-start gap-gutter-md">
          <h1
            className="animate-hero-item font-display font-bold text-display-lg-mobile md:text-display-lg text-dark-brown text-balance text-start"
            style={{ animationDelay: '160ms' }}
          >
            صُنع بحب من غزة
          </h1>

          <p
            className="animate-hero-item font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty max-w-prose text-start"
            style={{ animationDelay: '260ms' }}
          >
            ادعم حرفيي غزة واشترِ منتجات أصلية مصنوعة يدوياً مباشرة من صانعيها
          </p>

          <div
            className="animate-hero-item flex flex-wrap items-center gap-gutter-md pt-gutter-xs w-full sm:w-auto"
            style={{ animationDelay: '360ms' }}
          >
            <a
              href="#products"
              onClick={(e) => scrollToSection(e, 'products')}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary font-label text-label-lg px-6 py-3 min-h-11 rounded-md shadow-cta hover:bg-dark-brown active:scale-[0.97] transition-all duration-state-change ease-state-change whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span>تسوق الآن</span>
            </a>

            <a
              href="#artisans"
              onClick={(e) => scrollToSection(e, 'artisans')}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-gutter-sm bg-surface-container-low text-dark-brown border border-outline-variant font-label text-label-lg px-6 py-3 min-h-11 rounded-md hover:bg-primary-container active:scale-[0.97] transition-all duration-state-change ease-state-change whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span>تعرف على الحرفيين</span>
            </a>
          </div>
        </div>

        {/* بطاقة الصورة الرئيسية الكاملة (النهاية في اتجاه RTL) */}
        <div className="lg:col-span-6">
          <div
            className="animate-hero-item relative overflow-hidden rounded-xl shadow-warm-lg border border-outline-variant/60 min-h-72 md:min-h-96 flex flex-col items-center justify-end text-center"
            style={{ animationDelay: '220ms' }}
          >
            {/* صورة خلفية تغطي كامل البطاقة */}
            <img
              src={heroImage}
              alt="حرف غزاوية أصيلة تشمل الفخار والتطريز وخشب الزيتون وسلال القش"
              className="absolute inset-0 w-full h-full object-cover"
            />

            {/* تدرج دافئ داكن من الأسفل للأعلى لضمان وضوح النص */}
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/25 to-transparent"
              aria-hidden="true"
            />

            {/* النص والوسم فوق الصورة */}
            <div className="relative z-10 w-full px-gutter-lg py-gutter-xl flex flex-col items-center gap-gutter-xs backdrop-blur-[2px]">
              <span
                className="animate-hero-item font-headline font-bold text-headline-md text-white [text-shadow:0_2px_10px_rgba(0,0,0,0.65)]"
                style={{ animationDelay: '320ms' }}
              >
                حرفة غزاوية أصيلة
              </span>
              <span
                className="animate-hero-item inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-dark-brown/85 text-white border border-white/20 font-label text-label-sm [text-shadow:0_1px_4px_rgba(0,0,0,0.5)]"
                style={{ animationDelay: '440ms' }}
              >
                فخار - تطريز - خشب الزيتون - سلال
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
