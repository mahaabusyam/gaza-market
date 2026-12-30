import useScrollReveal from '../hooks/useScrollReveal';
import ArtisanCard from './ArtisanCard';

export default function ArtisansSection({ artisans }) {
  const [sectionRef, isVisible] = useScrollReveal();

  return (
    <section
      id="artisans"
      ref={sectionRef}
      className={`bg-surface-container py-section-sm md:py-section-lg border-y border-outline-variant/50 reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="max-w-6xl mx-auto px-page-margin md:px-gutter-xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-sm mb-gutter-xl">
          <h2 className="font-headline font-bold text-headline-md md:text-headline-lg text-dark-brown text-start">
            حرفيون مميزون
          </h2>
          <p className="font-body text-body-sm text-on-surface-variant text-start">
            حرفيون مستقلون وورش عائلية موثوقة
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 items-stretch gap-gutter-lg">
          {artisans.map((artisan, index) => (
            <ArtisanCard
              key={artisan.id}
              artisan={artisan}
              isVisible={isVisible}
              revealIndex={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
