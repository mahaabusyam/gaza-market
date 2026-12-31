import { WhatsAppIcon } from '../icons';
import { ORDER_STATUSES } from '../../data/adminDemo';
import { buildOrderWhatsAppUrl, formatCurrency } from '../../utils/storeData';
import { OrdersIcon } from './AdminIcons';

const statusSelectStyles = {
  جديد: 'bg-[#FFDBCA] text-[#78350F] border-[#B45309]/40',
  'قيد التجهيز': 'bg-[#FDF3D7] text-[#78350F] border-[#78350F]/30',
  'تم التوصيل': 'bg-[#DCFCE7] text-[#166534] border-[#166534]/30',
  ملغي: 'bg-[#FEE2E2] text-[#BA1A1A] border-[#BA1A1A]/30',
};

export default function AdminOrders({ orders, onStatusChange }) {
  const newCount = orders.filter((order) => order.status === 'جديد').length;

  return (
    <div className="flex flex-col gap-gutter-lg">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm text-start">
        <div>
          <h1 className="font-headline font-bold text-headline-md md:text-headline-lg text-dark-brown">
            الطلبات
          </h1>
          <p className="font-body text-body-sm text-on-surface-variant mt-1">
            الطلبات الحقيقية القادمة من المتجر مباشرة مع إشعار واتساب وتحديث الحالة
          </p>
        </div>

        {newCount > 0 && (
          <span className="inline-flex items-center self-start sm:self-auto gap-1.5 px-3.5 py-1.5 rounded-full bg-red-600 text-white font-label text-label-sm shadow-sm">
            <span>طلبات جديدة:</span>
            <span dir="ltr" className="font-bold">{newCount}</span>
          </span>
        )}
      </div>

      {orders.length === 0 ? (
        <div className="bg-surface-container-low rounded-xl p-gutter-xl shadow-warm border border-outline-variant/60 flex flex-col items-center text-center gap-gutter-sm">
          <span className="w-16 h-16 rounded-full bg-primary-container text-dark-brown flex items-center justify-center" aria-hidden="true">
            <OrdersIcon className="w-8 h-8" />
          </span>
          <h2 className="font-title font-bold text-title-lg text-dark-brown">
            لا توجد طلبات حتى الآن
          </h2>
          <p className="font-body text-body-sm text-on-surface-variant max-w-md">
            عندما يُكمل أي عميل طلباً من صفحة إتمام الطلب، سيظهر هنا تلقائياً باسمه ورقم جواله والمنتجات والإجمالي.
          </p>
        </div>
      ) : (
        <>
          {/* جدول الطلبات لسطح المكتب */}
          <div className="hidden md:block bg-surface-container-low rounded-xl shadow-warm border border-outline-variant/60 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[880px] text-start border-collapse">
                <thead>
                  <tr className="bg-surface-container/80 border-b border-outline-variant/50 text-on-surface-variant font-label text-label-sm">
                    <th className="px-gutter-md py-3.5 text-start">رقم الطلب</th>
                    <th className="px-gutter-md py-3.5 text-start">العميل والجوال</th>
                    <th className="px-gutter-md py-3.5 text-start">المنتجات</th>
                    <th className="px-gutter-md py-3.5 text-start">الإجمالي</th>
                    <th className="px-gutter-md py-3.5 text-start">الحالة</th>
                    <th className="px-gutter-md py-3.5 text-start">واتساب</th>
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
                          {order.phone && (
                            <span dir="ltr" className="text-label-sm text-on-surface-variant text-start">
                              {order.phone}
                            </span>
                          )}
                          <span className="text-label-sm text-on-surface-variant">
                            {order.city}
                            {order.address ? ` · ${order.address}` : ''}
                          </span>
                        </div>
                      </td>
                      <td className="px-gutter-md py-4 text-on-surface max-w-xs">
                        {order.productsSummary}
                      </td>
                      <td className="px-gutter-md py-4 font-bold text-primary whitespace-nowrap tabular-nums">
                        <span dir="ltr">{formatCurrency(order.total)} ₪</span>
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
                      <td className="px-gutter-md py-4 whitespace-nowrap">
                        <a
                          href={buildOrderWhatsAppUrl(order)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#166534] text-white font-label text-label-sm hover:opacity-90 transition-opacity"
                        >
                          <WhatsAppIcon className="w-4 h-4" />
                          <span>إرسال للإدارة</span>
                        </a>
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

                <div className="flex flex-col gap-0.5 text-body-sm">
                  <span className="font-bold text-dark-brown">{order.customer}</span>
                  {order.phone && (
                    <span dir="ltr" className="text-label-sm text-on-surface-variant text-start">
                      {order.phone}
                    </span>
                  )}
                  <span className="text-label-sm text-on-surface-variant">
                    {order.city}
                    {order.address ? ` · ${order.address}` : ''}
                  </span>
                </div>

                <p className="text-body-sm text-on-surface-variant leading-relaxed">
                  {order.productsSummary}
                </p>

                <div className="pt-2 border-t border-outline-variant/40 flex flex-wrap items-center justify-between gap-2">
                  <span dir="ltr" className="font-title font-bold text-primary text-title-md tabular-nums">
                    {formatCurrency(order.total)} ₪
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

                <a
                  href={buildOrderWhatsAppUrl(order)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-md bg-[#166534] text-white font-label text-label-sm hover:opacity-90 transition-opacity"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>فتح تفاصيل الطلب في واتساب</span>
                </a>
              </article>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
