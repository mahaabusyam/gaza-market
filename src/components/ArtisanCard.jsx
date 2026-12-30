import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { CraftIcon, LocationPinIcon, StarIcon } from './icons';

// بطاقة حرفي قابلة لإعادة الاستخدام مع تأثيرات التمرير والنقر
export default function ArtisanCard({ artisan, isVisible = true, revealIndex = 0 }) {
  const [isPulsing, setIsPulsing] = useState(false);
  const pulseTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (pulseTimerRef.current) {
        window.clearTimeout(pulseTimerRef.current);
      }
    };
  }, []);

  const handleCardClick = () => {
    setIsPulsing(false);
    window.requestAnimationFrame(() => {
      setIsPulsing(true);
    });
    if (pulseTimerRef.current) {
      window.clearTimeout(pulseTimerRef.current);
    }
    pulseTimerRef.current = window.setTimeout(() => {
      setIsPulsing(false);
    }, 320);
  };

  return (
    <article
      onClick={handleCardClick}
      style={{ transitionDelay: isVisible ? `${revealIndex * 100}ms` : '0ms' }}
      className={`group h-full bg-surface-container-low rounded-lg p-gutter-lg shadow-warm border border-outline-variant/60 flex flex-col justify-between gap-gutter-md cursor-pointer active:scale-[0.96] reveal-card ${
        isVisible ? 'is-visible' : ''
      } ${isPulsing ? 'animate-card-pulse' : ''}`}
    >
      <div className="flex items-start gap-gutter-md min-w-0">
        <div
          className="w-14 h-14 shrink-0 rounded-full flex items-center justify-center text-dark-brown overflow-hidden transition-transform duration-300 ease-out group-hover:scale-105"
          style={{ backgroundColor: artisan.imageBg }}
          aria-hidden="true"
        >
          <CraftIcon
            name={artisan.icon}
            className="w-7 h-7 transition-transform duration-300 ease-out group-hover:scale-105"
            strokeWidth={1.75}
          />
        </div>
        <div className="flex flex-col gap-gutter-xs text-start min-w-0 flex-1">
          <h3 className="font-title font-bold text-title-md text-dark-brown whitespace-nowrap truncate">
            {artisan.name}
          </h3>
          <p className="font-label text-label-md text-primary">{artisan.craft}</p>
          <p className="inline-flex items-center gap-gutter-xs font-body text-body-sm text-on-surface-variant">
            <LocationPinIcon className="w-4 h-4 shrink-0 text-primary" />
            <span>{artisan.location}</span>
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-gutter-xs pt-gutter-sm border-t border-outline-variant/40 text-start">
        <div className="inline-flex items-center gap-gutter-xs">
          <StarIcon className="w-5 h-5 text-primary" />
          <span
            dir="ltr"
            className="font-title font-bold text-title-lg text-dark-brown tabular-nums"
          >
            {artisan.rating.toFixed(1)}
          </span>
        </div>
        <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
          (<span dir="ltr">{artisan.reviews}</span> تقييم) -{' '}
          <span dir="ltr">{artisan.items}</span> منتجاً
        </p>
      </div>

      <div>
        <Link
          to={`/artisan/${artisan.id}`}
          onClick={(e) => {
            e.stopPropagation();
            handleCardClick();
          }}
          className="w-full inline-flex items-center justify-center bg-dark-brown text-on-dark-brown font-label text-label-lg px-6 py-3 min-h-11 rounded-md shadow-cta hover:bg-primary active:scale-[0.97] transition-all duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <span>عرض المتجر</span>
        </Link>
      </div>
    </article>
  );
}
