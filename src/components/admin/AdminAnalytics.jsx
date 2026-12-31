import {
  salesByCategory,
  topSellingProducts,
  weeklySales,
} from '../../data/adminDemo';

export default function AdminAnalytics() {
  const maxSales = Math.max(...weeklySales.map((d) => d.amount));
  const maxSold = Math.max(...topSellingProducts.map((p) => p.sold));

  // حساب قطاعات المخطط الدائري بصيغة SVG
  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  let accumulatedPercent = 0;

  return (
    <div className="flex flex-col gap-gutter-lg">
      <div className="text-start">
        <h1 className="font-headline font-bold text-headline-md md:text-headline-lg text-dark-brown">
          التحليل
        </h1>
        <p className="font-body text-body-sm text-on-surface-variant mt-1">
          تقارير المبيعات وأداء الفئات وأفضل المنتجات مبيعاً
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
        {/* المخطط العمودي: مبيعات آخر 7 أيام */}
        <section className="lg:col-span-7 bg-surface-container-low rounded-xl p-gutter-lg shadow-warm border border-outline-variant/60 flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-2 text-start">
            <h2 className="font-title font-bold text-title-lg text-dark-brown">
              مبيعات آخر 7 أيام
            </h2>
            <span className="font-label text-label-sm text-[#166534] bg-[#DCFCE7] px-3 py-1 rounded-full">
              بالشيكل
            </span>
          </div>

          <div className="w-full pt-4">
            <div className="grid grid-cols-7 gap-2 sm:gap-4 items-end h-56 border-b border-outline-variant/60 pb-2 px-1">
              {weeklySales.map((item) => {
                const heightPercent = Math.round((item.amount / maxSales) * 100);
                const isPeak = item.amount === maxSales;
                return (
                  <div
                    key={item.day}
                    className="h-full flex flex-col items-center justify-end gap-1.5 group"
                  >
                    <span
                      dir="ltr"
                      className="text-[11px] sm:text-label-sm font-bold text-dark-brown tabular-nums"
                    >
                      {item.amount}
                    </span>
                    <div
                      style={{ height: `${Math.max(heightPercent, 10)}%` }}
                      title={`${item.day}: ${item.amount} شيكل`}
                      className={`w-full max-w-[44px] rounded-t-md transition-all duration-300 group-hover:opacity-85 ${
                        isPeak ? 'bg-[#166534]' : 'bg-[#78350F]'
                      }`}
                    />
                  </div>
                );
              })}
            </div>
            <div className="grid grid-cols-7 gap-2 sm:gap-4 pt-2 px-1 text-center">
              {weeklySales.map((item) => (
                <span
                  key={item.day}
                  className="text-[11px] sm:text-label-sm font-medium text-on-surface-variant truncate"
                >
                  {item.day}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* المخطط الدائري: المبيعات حسب الفئة */}
        <section className="lg:col-span-5 bg-surface-container-low rounded-xl p-gutter-lg shadow-warm border border-outline-variant/60 flex flex-col gap-gutter-md">
          <h2 className="font-title font-bold text-title-lg text-dark-brown text-start">
            المبيعات حسب الفئة
          </h2>

          <div className="flex flex-col sm:flex-row lg:flex-col items-center justify-center gap-gutter-lg flex-1">
            <div className="relative w-44 h-44 shrink-0">
              <svg
                viewBox="0 0 160 160"
                className="w-full h-full -rotate-90"
                role="img"
                aria-label="مخطط دائري للمبيعات حسب الفئة: أكل وفخار وتطريز"
              >
                <circle
                  cx="80"
                  cy="80"
                  r={radius}
                  fill="none"
                  stroke="#F7F0E6"
                  strokeWidth="26"
                />
                {salesByCategory.map((segment) => {
                  const dashLength = (segment.value / 100) * circumference;
                  const dashOffset = -((accumulatedPercent / 100) * circumference);
                  accumulatedPercent += segment.value;
                  return (
                    <circle
                      key={segment.label}
                      cx="80"
                      cy="80"
                      r={radius}
                      fill="none"
                      stroke={segment.color}
                      strokeWidth="26"
                      strokeDasharray={`${dashLength} ${circumference}`}
                      strokeDashoffset={dashOffset}
                    />
                  );
                })}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="font-label text-label-sm text-on-surface-variant">
                  الإجمالي
                </span>
                <span dir="ltr" className="font-headline font-bold text-title-lg text-dark-brown">
                  3,450 ₪
                </span>
              </div>
            </div>

            {/* دليل الألوان */}
            <ul className="w-full flex flex-col gap-2.5">
              {salesByCategory.map((segment) => (
                <li
                  key={segment.label}
                  className="flex items-center justify-between gap-gutter-sm text-body-sm"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="w-3.5 h-3.5 rounded-sm shrink-0"
                      style={{ backgroundColor: segment.color }}
                      aria-hidden="true"
                    />
                    <span className="font-bold text-dark-brown">{segment.label}</span>
                  </div>
                  <div className="flex items-center gap-3 tabular-nums">
                    <span dir="ltr" className="text-on-surface-variant">
                      {segment.amount.toLocaleString('en-US')} ₪
                    </span>
                    <span dir="ltr" className="font-bold text-dark-brown min-w-[38px] text-end">
                      {segment.value}%
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      {/* أفضل 3 منتجات مبيعاً */}
      <section className="bg-surface-container-low rounded-xl p-gutter-lg shadow-warm border border-outline-variant/60 flex flex-col gap-gutter-md">
        <h2 className="font-title font-bold text-title-lg text-dark-brown text-start">
          أفضل 3 منتجات مبيعاً
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
          {topSellingProducts.map((product, index) => {
            const percent = Math.round((product.sold / maxSold) * 100);
            return (
              <article
                key={product.id}
                className="rounded-lg border border-outline-variant/60 bg-surface p-gutter-md flex flex-col gap-3 text-start"
              >
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 shrink-0 rounded-full bg-[#78350F] text-white font-label text-label-sm flex items-center justify-center tabular-nums">
                    {index + 1}
                  </span>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-12 h-12 rounded-md object-cover border border-outline-variant/50 shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <h3 className="font-title font-bold text-body-sm text-dark-brown truncate">
                      {product.name}
                    </h3>
                    <p className="font-body text-label-sm text-on-surface-variant">
                      {product.category}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between text-label-sm">
                    <span className="text-[#166534] font-bold">
                      تم بيع {product.sold} قطعة
                    </span>
                    <span dir="ltr" className="font-bold text-dark-brown">
                      {(product.sold * product.price).toLocaleString('en-US')} ₪
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-surface-container-high overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#166534] transition-all duration-500"
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
