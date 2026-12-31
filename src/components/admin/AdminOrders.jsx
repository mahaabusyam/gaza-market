import { ORDER_STATUSES } from '../../data/adminDemo';

const statusSelectStyles = {
  جديد: 'bg-[#FFDBCA] text-[#78350F] border-[#B45309]/40',
  'قيد التجهيز': 'bg-[#FDF3D7] text-[#78350F] border-[#78350F]/30',
  'تم التوصيل': 'bg-[#DCFCE7] text-[#166534] border-[#166534]/30',
  ملغي: 'bg-[#FEE2E2] text-[#BA1A1A] border-[#BA1A1A]/30',
};

export default function AdminOrders({ orders, onStatusChange }) {
  return (
    <div className="flex flex-col gap-gutter-lg">
      <div className="text-start">
        <h1 className="font-headline font-bold text-headline-md md:text-headline-lg text-dark-brown">
          الطلبات
        </h1>
        <p className="font-body text-body-sm text-on-surface-variant mt-1">
          متابعة الطلبات وتحديث حالتها مباشرة
        </p>
      </div>

      {/* جدول الطلبات لسطح المكتب */}
      <div className="hidden md:block bg-surface-container-low rounded-xl shadow-warm border border-outline-variant/60 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-start border-collapse">
            <thead>
              <tr className="bg-surface-container/80 border-b border-outline-variant/50 text-on-surface-variant font-label text-label-sm">
                <th className="px-gutter-md py-3.5 text-start">رقم الطلب</th>
                <th className="px-gutter-md py-3.5 text-start">العميل</th>
                <th className="px-gutter-md py-3.5 text-start">المنتجات</th>
                <th className="px-gutter-md py-3.5 text-start">الإجمالي</th>
                <th className="px-gutter-md py-3.5 text-start">الحالة</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/40 text-body-sm">
              {orders.map((order) => (
                <tr key={order.id} className="hover:bg-surface-container/40 transition-colors">
                  <td className="px-gutter-md py-4 whitespace-nowrap">
                    <div className="flex flex-col">
                      <span dir="ltr" className="font-bold text-dark-brown">
                        {order.id}
                      </span>
                      <span className="text-label-sm text-on-surface-variant">
                        {order.date}
                      </span>
                    </div>
                  </td>
                  <td className="px-gutter-md py-4 whitespace-nowrap">
                    <div className="flex flex-col">
                      <span className="font-bold text-dark-brown">{order.customer}</span>
                      <span className="text-label-sm text-on-surface-variant">
                        {order.city}
                      </span>
                    </div>
                  </td>
                  <td className="px-gutter-md py-4 text-on-surface max-w-xs">
                    {order.productsSummary}
                  </td>
                  <td className="px-gutter-md py-4 font-bold text-primary whitespace-nowrap">
                    <span dir="ltr">{order.total} ₪</span>
                  </td>
                  <td className="px-gutter-md py-4 whitespace-nowrap">
                    <select
                      value={order.status}
                      onChange={(e) => onStatusChange(order.id, e.target.value)}
                      aria-label={`تغيير حالة الطلب ${order.id}`}
                      className={`rounded-full border px-3 py-1.5 font-label text-label-sm cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/30 transition-colors ${
                        statusSelectStyles[order.status] || 'bg-white text-dark-brown border-outline-variant'
                      }`}
                    >
                      {ORDER_STATUSES.map((status) => (
                        <option key={status} value={status} className="bg-white text-dark-brown">
                          {status}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* بطاقات الطلبات للجوال */}
      <div className="flex flex-col gap-gutter-md md:hidden">
        {orders.map((order) => (
          <article
            key={order.id}
            className="bg-surface-container-low rounded-xl p-gutter-md shadow-warm border border-outline-variant/60 flex flex-col gap-2.5 text-start"
          >
            <div className="flex items-center justify-between gap-2">
              <span dir="ltr" className="font-bold text-dark-brown text-body-md">
                {order.id}
              </span>
              <span className="text-label-sm text-on-surface-variant">{order.date}</span>
            </div>

            <div className="text-body-sm">
              <span className="font-bold text-dark-brown">{order.customer}</span>
              <span className="text-on-surface-variant"> · {order.city}</span>
            </div>

            <p className="text-body-sm text-on-surface-variant leading-relaxed">
              {order.productsSummary}
            </p>

            <div className="pt-2 border-t border-outline-variant/40 flex items-center justify-between gap-2">
              <span dir="ltr" className="font-title font-bold text-primary text-title-md">
                {order.total} ₪
              </span>
              <select
                value={order.status}
                onChange={(e) => onStatusChange(order.id, e.target.value)}
                aria-label={`تغيير حالة الطلب ${order.id}`}
                className={`rounded-full border px-3 py-1.5 font-label text-label-sm cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/30 ${
                  statusSelectStyles[order.status] || 'bg-white text-dark-brown border-outline-variant'
                }`}
              >
                {ORDER_STATUSES.map((status) => (
                  <option key={status} value={status} className="bg-white text-dark-brown">
                    {status}
                  </option>
                ))}
              </select>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
