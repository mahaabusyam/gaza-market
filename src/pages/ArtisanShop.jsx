import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { ArrowRightIcon, CraftIcon, LocationPinIcon, StarIcon, WhatsAppIcon } from '../components/icons';
import { ADMIN_WHATSAPP_NUMBER } from '../utils/storeData';
import { artisans, products } from '../data/market';

// صفحة متجر الحرفي (مسار /artisan/:id)
export default function ArtisanShop({ onAdd }) {
  const { id } = useParams();
  const artisanId = Number(id);
  const artisan = artisans.find((item) => item.id === artisanId);
  const artisanProducts = products.filter((item) => item.artisanId === artisanId);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [id]);

  if (!artisan) {
    return (
      <section className="max-w-4xl mx-auto px-page-margin md:px-gutter-xl py-section-lg text-center">
        <div className="bg-surface-container-low rounded-xl p-gutter-xl shadow-warm border border-outline-variant/60 flex flex-col items-center gap-gutter-md">
          <h1 className="font-headline font-bold text-headline-lg text-dark-brown">
            لم يتم العثور على المتجر
          </h1>
          <p className="font-body text-body-md text-on-surface-variant">
            يبدو أن رابط المتجر غير صحيح أو غير متاح حالياً.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-gutter-sm bg-primary text-on-primary font-label text-label-lg px-6 py-3 rounded-md shadow-cta hover:bg-dark-brown transition-colors duration-state-change ease-state-change"
          >
            <ArrowRightIcon className="w-4 h-4" />
            <span>العودة إلى الرئيسية</span>
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-6xl mx-auto px-page-margin md:px-gutter-xl py-section-sm md:py-section-lg">
      <div className="mb-gutter-lg text-start">
        <Link
          to="/"
          className="inline-flex items-center gap-gutter-xs font-label text-label-md text-primary hover:text-dark-brown transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-sm"
        >
          <ArrowRightIcon className="w-4 h-4" />
          <span>العودة إلى الرئيسية</span>
        </Link>
      </div>

      {/* بطاقة تعريف الحرفي */}
      <div className="bg-surface-container-low rounded-xl p-gutter-lg md:p-gutter-xl shadow-warm border border-outline-variant/60 flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg mb-section-sm">
        <div className="flex items-start sm:items-center gap-gutter-md text-start">
          <div
            className="w-20 h-20 shrink-0 rounded-full flex items-center justify-center text-dark-brown"
            style={{ backgroundColor: artisan.imageBg }}
            aria-hidden="true"
          >
            <CraftIcon name={artisan.icon} className="w-10 h-10" strokeWidth={1.6} />
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-headline font-bold text-headline-md md:text-headline-lg text-dark-brown">
              {artisan.name}
            </h1>
            <p className="font-label text-label-lg text-primary">{artisan.craft}</p>
            <div className="flex flex-wrap items-center gap-gutter-md text-body-sm text-on-surface-variant">
              <span className="inline-flex items-center gap-gutter-xs">
                <LocationPinIcon className="w-4 h-4 text-primary" />
                <span>{artisan.location}</span>
              </span>
              <span className="inline-flex items-center gap-gutter-xs">
                <StarIcon className="w-4 h-4 text-primary" />
                <span dir="ltr" className="font-bold text-dark-brown tabular-nums">
                  {artisan.rating.toFixed(1)}
                </span>
                <span className="tabular-nums">
                  (<span dir="ltr">{artisan.reviews}</span> تقييم)
                </span>
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-sm shrink-0">
          <span className="inline-flex items-center px-gutter-md py-2 rounded-full bg-secondary-container text-dark-brown font-label text-label-sm">
            {artisanProducts.length} منتجات متوفرة
          </span>
          <a
            href={`https://wa.me/${ADMIN_WHATSAPP_NUMBER}?text=${encodeURIComponent(`مرحباً، أود الاستفسار عن منتجات ${artisan.name} في سوق غزة`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#166534] text-white font-label text-label-sm hover:opacity-90 transition-opacity"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>استفسار واتساب</span>
          </a>
        </div>
      </div>

      {/* منتجات الحرفي المتوفرة */}
      <div className="mb-gutter-lg text-start">
        <h2 className="font-headline font-bold text-headline-md text-dark-brown">
          منتجات {artisan.name}
        </h2>
      </div>

      {artisanProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 items-stretch gap-gutter-lg">
          {artisanProducts.map((product) => (
            <ProductCard key={product.id} product={product} onAdd={onAdd} />
          ))}
        </div>
      ) : (
        <div className="bg-surface-container-low rounded-lg p-gutter-xl shadow-warm border border-outline-variant/60 text-center text-on-surface-variant font-body text-body-md">
          سيتم إضافة المزيد من منتجات هذا المتجر قريباً.
        </div>
      )}
    </section>
  );
}
