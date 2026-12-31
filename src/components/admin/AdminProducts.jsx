import { useState } from 'react';
import { categories } from '../../data/market';

const ALL_CATEGORY = 'الكل';

export default function AdminProducts({ products }) {
  const [activeCategory, setActiveCategory] = useState(ALL_CATEGORY);
  const filterOptions = [ALL_CATEGORY, ...categories];

  const filtered =
    activeCategory === ALL_CATEGORY
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <div className="flex flex-col gap-gutter-lg">
      <div className="text-start">
        <h1 className="font-headline font-bold text-headline-md md:text-headline-lg text-dark-brown">
          المنتجات
        </h1>
        <p className="font-body text-body-sm text-on-surface-variant mt-1">
          عرض المخزون والمبيعات لـ <span dir="ltr">{filtered.length}</span> منتج
        </p>
      </div>

      {/* تصفية حسب الفئة */}
      <div
        role="tablist"
        aria-label="تصفية المنتجات حسب الفئة"
        className="flex flex-wrap items-center gap-gutter-sm"
      >
        {filterOptions.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-1.5 rounded-full font-label text-label-md transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#78350F] text-white shadow-sm'
                  : 'bg-surface-container-low text-dark-brown border border-outline-variant hover:bg-primary-container'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* جدول المنتجات لسطح المكتب */}
      <div className="hidden md:block bg-surface-container-low rounded-xl shadow-warm border border-outline-variant/60 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-start border-collapse">
            <thead>
              <tr className="bg-surface-container/80 border-b border-outline-variant/50 text-on-surface-variant font-label text-label-sm">
                <th className="px-gutter-md py-3.5 text-start">المنتج</th>
                <th className="px-gutter-md py-3.5 text-start">الحرفي</th>
                <th className="px-gutter-md py-3.5 text-start">الفئة</th>
                <th className="px-gutter-md py-3.5 text-start">السعر</th>
                <th className="px-gutter-md py-3.5 text-start">المخزون</th>
                <th className="px-gutter-md py-3.5 text-start">المبيعات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/40 text-body-sm">
              {filtered.map((product) => {
                const isLowStock = product.stock <= 10;
                return (
                  <tr key={product.id} className="hover:bg-surface-container/40 transition-colors">
                    <td className="px-gutter-md py-3">
                      <div className="flex items-center gap-gutter-sm">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-12 h-12 rounded-md object-cover border border-outline-variant/50 shrink-0"
                        />
                        <span className="font-bold text-dark-brown">{product.name}</span>
                      </div>
                    </td>
                    <td className="px-gutter-md py-3 text-on-surface-variant whitespace-nowrap">
                      {product.artisanName}
                    </td>
                    <td className="px-gutter-md py-3 whitespace-nowrap">
                      <span className="inline-flex px-2.5 py-0.5 rounded-full bg-surface-container text-dark-brown font-label text-label-sm">
                        {product.category}
                      </span>
                    </td>
                    <td className="px-gutter-md py-3 font-bold text-primary whitespace-nowrap">
                      <span dir="ltr">{product.price} ₪</span>
                    </td>
                    <td className="px-gutter-md py-3 whitespace-nowrap">
                      <span
                        className={`inline-flex px-2.5 py-0.5 rounded-full font-label text-label-sm tabular-nums ${
                          isLowStock
                            ? 'bg-[#FFDBCA] text-[#78350F]'
                            : 'bg-[#DCFCE7] text-[#166534]'
                        }`}
                      >
                        {product.stock} قطعة
                      </span>
                    </td>
                    <td className="px-gutter-md py-3 font-bold text-[#166534] tabular-nums whitespace-nowrap">
                      {product.sold}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* بطاقات المنتجات للجوال */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md md:hidden">
        {filtered.map((product) => {
          const isLowStock = product.stock <= 10;
          return (
            <article
              key={product.id}
              className="bg-surface-container-low rounded-xl p-3 shadow-warm border border-outline-variant/60 flex items-center gap-3 text-start"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-16 h-16 rounded-md object-cover shrink-0 border border-outline-variant/50"
              />
              <div className="flex-1 min-w-0 flex flex-col gap-1">
                <h2 className="font-title font-bold text-body-sm text-dark-brown truncate">
                  {product.name}
                </h2>
                <p className="font-body text-label-sm text-on-surface-variant truncate">
                  {product.artisanName}
                </p>
                <div className="flex flex-wrap items-center gap-2 text-label-sm">
                  <span dir="ltr" className="font-bold text-primary">
                    {product.price} ₪
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full ${
                      isLowStock ? 'bg-[#FFDBCA] text-[#78350F]' : 'bg-[#DCFCE7] text-[#166534]'
                    }`}
                  >
                    مخزون: {product.stock}
                  </span>
                  <span className="text-[#166534] font-bold">مباع: {product.sold}</span>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
