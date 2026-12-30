import useScrollReveal from '../hooks/useScrollReveal';
import { HeartIcon, HomeIcon, UsersIcon } from './icons';

// مميزات سوق غزة الثلاث
const features = [
  {
    id: 'direct',
    title: 'مباشرة من الصانع',
    description: 'دون وسطاء — كل طلب يصلك مباشرة من الحرفيين المستقلين.',
    bgClass: 'bg-primary-container',
    Icon: UsersIcon,
  },
  {
    id: 'fair',
    title: 'أسعار عادلة',
    description: 'تسعير شفاف يقدّر المهارة اليدوية والحرفة الأصيلة.',
    bgClass: 'bg-secondary-container',
    Icon: HeartIcon,
  },
  {
    id: 'support',
    title: 'ادعم عائلات غزة',
    description: 'شراؤك يسهم في استدامة سبل العيش المحلية وحفظ التراث.',
    bgClass: 'bg-primary-container',
    Icon: HomeIcon,
  },
];

export default function WhyUs() {
  const [sectionRef, isVisible] = useScrollReveal();

  return (
    <section
      id="why-us"
      ref={sectionRef}
      className={`bg-surface-container py-section-sm md:py-section-lg border-t border-outline-variant/50 reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="max-w-6xl mx-auto px-page-margin md:px-gutter-xl">
        <div className="mb-gutter-xl text-start">
          <h2 className="font-headline font-bold text-headline-md md:text-headline-lg text-dark-brown">
            لماذا سوق غزة؟
          </h2>
        </div>

        {/* بطاقة واحدة بيضاء مع فواصل منطقية مناسبة لاتجاه RTL وحركة صناديق الأيقونات */}
        <div className="bg-surface-container-low rounded-xl shadow-warm border border-outline-variant/60 grid grid-cols-1 md:grid-cols-3">
          {features.map((feature, index) => {
            const IconComponent = feature.Icon;
            const isLast = index === features.length - 1;
            return (
              <div
                key={feature.id}
                style={{ transitionDelay: isVisible ? `${index * 100}ms` : '0ms' }}
                className={`why-feature p-gutter-lg md:p-gutter-xl flex items-start gap-gutter-md text-start border-outline-variant/50 cursor-pointer reveal-section ${
                  isVisible ? 'is-visible' : ''
                } ${!isLast ? 'border-b md:border-b-0 md:border-e' : ''}`}
              >
                <span
                  style={{ animationDelay: isVisible ? `${index * 120}ms` : '0ms' }}
                  className={`why-icon-box w-12 h-12 shrink-0 rounded-md ${feature.bgClass} flex items-center justify-center text-dark-brown ${
                    isVisible ? 'is-visible' : ''
                  }`}
                  aria-hidden="true"
                >
                  {/* طبقة اللمعان المتحركة (كل 4 ثوانٍ وعند التمرير) */}
                  <span
                    className="why-icon-shine"
                    style={{ animationDelay: `${index * 0.7}s` }}
                  />
                  <IconComponent className="w-6 h-6 relative z-10" />
                </span>
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-title font-bold text-title-lg text-dark-brown">
                    {feature.title}
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
