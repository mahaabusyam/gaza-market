import {
  ArtisansIcon,
  OrdersIcon,
  ProductsIcon,
  TrendUpIcon,
} from './AdminIcons';

const statusBadgeClass = {
  جديد: 'bg-[#FFDBCA] text-[#78350F]',
  'قيد التجهيز': 'bg-[#FDF3D7] text-[#78350F]',
  'تم التوصيل': 'bg-[#DCFCE7] text-[#166534]',
  ملغي: 'bg-[#FEE2E2] text-[#BA1A1A]',
};

const cardIconMap = {
  artisans: { Icon: ArtisansIcon, bg: 'bg-[#FFDBCA]', color: 'text-[#78350F]' },
  products: { Icon: ProductsIcon, bg: 'bg-[#DCFCE7]', color: 'text-[#166534]' },
  sales: { Icon: TrendUpIcon, bg: 'bg-[#FDF3D7]', color: 'text-[#B45309]' },
  ordersToday: { Icon: OrdersIcon, bg: 'bg-[#DCFCE7]', color: 'text-[#166534]' },
};

export default function AdminOverview({ stats, orders, onNavigate }) {
  return (
    <div className="flex flex-col gap-gutter-lg">
      {/* عنوان الصفحة */}
      <div className="text-start">
        <h1 className="font-headline font-bold text-headline-md md:text-headline-lg text-dark-brown">
          لوحة التحكم
        </h1>
        <p className="font-body text-body-sm text-on-surface-variant mt-1">
          نظرة عامة على أداء سوق غزة اليوم
        </p>
      </div>

      {/* 4 بطاقات إحصائية */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-md">
        {stats.map((stat) => {
          const config = cardIconMap[stat.id] || cardIconMap.artisans;
          const IconComponent = config.Icon;
          return (
            <article
              key={stat.id}
              className="bg-surface-container-low rounded-xl p-gutter-lg shadow-warm border border-outline-variant/60 flex items-center justify-between gap-gutter-md"
            >
              <div className="flex flex-col gap-1 text-start min-w-0">
                <span className="font-label text-label-md text-on-surface-variant">
                  {stat.label}
                </span>
                <span className="font-headline font-bold text-headline-md text-dark-brown tabular-nums">
                  {stat.value}
                </span>
              </div>
              <span
                className={`w-12 h-12 shrink-0 rounded-lg ${config.bg} ${config.color} flex items-center justify-center`}
                aria-hidden="true"
              >
                <IconComponent className="w-6 h-6" />
              </span>
            </article>
          );
        })}
      </div>

      {/* آخر الطلبات */}
      <section className="bg-surface-container-low rounded-xl shadow-warm border border-outline-variant/60 overflow-hidden">
        <div className="px-gutter-lg py-gutter-md border-b border-outline-variant/50 flex items-center justify-between gap-gutter-sm">
          <h2 className="font-title font-bold text-title-lg text-dark-brown">
            أحدث الطلبات
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('orders')}
            className="font-label text-label-md text-primary hover:text-dark-brown transition-colors cursor-pointer"
          >
            عرض الكل
          </button>
        </div>

        {orders.length === 0 ? (
          <div className="px-gutter-lg py-gutter-xl text-center text-on-surface-variant font-body text-body-sm">
            لا توجد طلبات مسجلة بعد. أي طلب يتم إرساله من المتجر سيظهر هنا تلقائياً.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[580px] text-start border-collapse">
              <thead>
                <tr className="bg-surface-container/70 border-b border-outline-variant/50 text-on-surface-variant font-label text-label-sm">
                  <th className="px-gutter-lg py-3 text-start">رقم الطلب</th>
                  <th className="px-gutter-lg py-3 text-start">العميل</th>
                  <th className="px-gutter-lg py-3 text-start">المدينة</th>
                  <th className="px-gutter-lg py-3 text-start">الإجمالي</th>
                  <th className="px-gutter-lg py-3 text-start">الحالة</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/40 text-body-sm">
                {orders.slice(0, 5).map((order) => (
                  <tr key={order.id} className="hover:bg-surface-container/40 transition-colors">
                    <td className="px-gutter-lg py-3.5 font-bold text-dark-brown whitespace-nowrap">
                      <span dir="ltr">{order.id}</span>
                    </td>
                    <td className="px-gutter-lg py-3.5 text-on-surface font-medium whitespace-nowrap">
                      {order.customer}
                    </td>
                    <td className="px-gutter-lg py-3.5 text-on-surface-variant whitespace-nowrap">
                      {order.city}
                    </td>
                    <td className="px-gutter-lg py-3.5 font-bold text-primary whitespace-nowrap">
                      <span dir="ltr">{order.total} ₪</span>
                    </td>
                    <td className="px-gutter-lg py-3.5 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full font-label text-label-sm ${
                          statusBadgeClass[order.status] || 'bg-surface-container text-dark-brown'
                        }`}
                      >
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
