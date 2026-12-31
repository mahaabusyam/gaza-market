import { CheckIcon } from '../icons';
import {
  computeArtisanFinancials,
  formatCurrency,
  roundMoney,
} from '../../utils/storeData';
import { PaymentsIcon, TrendUpIcon, WalletIcon } from './AdminIcons';

export default function AdminPayments({ artisans, orders, payouts, onMarkPaid }) {
  const rows = artisans.map((artisan) => ({
    artisan,
    ...computeArtisanFinancials(artisan, orders, payouts),
  }));

  const sortedRows = [...rows].sort((a, b) => {
    if (b.amountToPay !== a.amountToPay) return b.amountToPay - a.amountToPay;
    return b.totalSales - a.totalSales;
  });

  const totals = rows.reduce(
    (acc, row) => ({
      sales: roundMoney(acc.sales + row.totalSales),
      commission: roundMoney(acc.commission + row.commission),
      due: roundMoney(acc.due + row.amountToPay),
      paid: roundMoney(acc.paid + row.paidAmount),
    }),
    { sales: 0, commission: 0, due: 0, paid: 0 }
  );

  return (
    <div className="flex flex-col gap-gutter-lg">
      <div className="text-start">
        <h1 className="font-headline font-bold text-headline-md md:text-headline-lg text-dark-brown">
          المدفوعات
        </h1>
        <p className="font-body text-body-sm text-on-surface-variant mt-1">
          حساب مبيعات كل حرفي، عمولة المنصة (10%)، وصافي المستحقات الجاهزة للدفع
        </p>
      </div>

      {/* بطاقات ملخص المدفوعات */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-md">
        <article className="bg-surface-container-low rounded-xl p-gutter-lg shadow-warm border border-outline-variant/60 flex items-center justify-between gap-gutter-md">
          <div className="flex flex-col gap-1 text-start min-w-0">
            <span className="font-label text-label-md text-on-surface-variant">
              إجمالي مبيعات الحرفيين
            </span>
            <span dir="ltr" className="font-headline font-bold text-headline-md text-dark-brown tabular-nums text-start">
              {formatCurrency(totals.sales)} ₪
            </span>
          </div>
          <span className="w-12 h-12 shrink-0 rounded-lg bg-[#FFDBCA] text-[#78350F] flex items-center justify-center" aria-hidden="true">
            <TrendUpIcon className="w-6 h-6" />
          </span>
        </article>

        <article className="bg-surface-container-low rounded-xl p-gutter-lg shadow-warm border border-outline-variant/60 flex items-center justify-between gap-gutter-md">
          <div className="flex flex-col gap-1 text-start min-w-0">
            <span className="font-label text-label-md text-on-surface-variant">
              عمولة المنصة (10%)
            </span>
            <span dir="ltr" className="font-headline font-bold text-headline-md text-[#B45309] tabular-nums text-start">
              {formatCurrency(totals.commission)} ₪
            </span>
          </div>
          <span className="w-12 h-12 shrink-0 rounded-lg bg-[#FDF3D7] text-[#B45309] flex items-center justify-center" aria-hidden="true">
            <PaymentsIcon className="w-6 h-6" />
          </span>
        </article>

        <article className="bg-surface-container-low rounded-xl p-gutter-lg shadow-warm border border-outline-variant/60 flex items-center justify-between gap-gutter-md">
          <div className="flex flex-col gap-1 text-start min-w-0">
            <span className="font-label text-label-md text-on-surface-variant">
              المتبقي للدفع
            </span>
            <span dir="ltr" className="font-headline font-bold text-headline-md text-dark-brown tabular-nums text-start">
              {formatCurrency(totals.due)} ₪
            </span>
          </div>
          <span className="w-12 h-12 shrink-0 rounded-lg bg-[#FFDBCA] text-[#78350F] flex items-center justify-center" aria-hidden="true">
            <WalletIcon className="w-6 h-6" />
          </span>
        </article>

        <article className="bg-surface-container-low rounded-xl p-gutter-lg shadow-warm border border-outline-variant/60 flex items-center justify-between gap-gutter-md">
          <div className="flex flex-col gap-1 text-start min-w-0">
            <span className="font-label text-label-md text-on-surface-variant">
              تم دفعه للحرفيين
            </span>
            <span dir="ltr" className="font-headline font-bold text-headline-md text-[#166534] tabular-nums text-start">
              {formatCurrency(totals.paid)} ₪
            </span>
          </div>
          <span className="w-12 h-12 shrink-0 rounded-lg bg-[#DCFCE7] text-[#166534] flex items-center justify-center" aria-hidden="true">
            <CheckIcon className="w-6 h-6" />
          </span>
        </article>
      </div>

      {/* جدول المدفوعات لسطح المكتب */}
      <div className="hidden md:block bg-surface-container-low rounded-xl shadow-warm border border-outline-variant/60 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] text-start border-collapse">
            <thead>
              <tr className="bg-surface-container/80 border-b border-outline-variant/50 text-on-surface-variant font-label text-label-sm">
                <th className="px-gutter-md py-3.5 text-start">الحرفي</th>
                <th className="px-gutter-md py-3.5 text-start">إجمالي المبيعات</th>
                <th className="px-gutter-md py-3.5 text-start">عمولة المنصة (10%)</th>
                <th className="px-gutter-md py-3.5 text-start">المبلغ المستحق للحرفي</th>
                <th className="px-gutter-md py-3.5 text-start">المدفوع مسبقاً</th>
                <th className="px-gutter-md py-3.5 text-start">إجراء</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/40 text-body-sm">
              {sortedRows.map((row) => {
                const canPay = row.amountToPay > 0;
                const fullyPaid = row.totalSales > 0 && row.amountToPay === 0;
                const isNegative = row.amountToPay < 0;
                return (
                  <tr key={row.artisan.id} className="hover:bg-surface-container/40 transition-colors">
                    <td className="px-gutter-md py-4 whitespace-nowrap">
                      <div className="flex flex-col">
                        <span className="font-bold text-dark-brown">{row.artisan.name}</span>
                        <span className="text-label-sm text-on-surface-variant">
                          {row.artisan.craft} · {row.artisan.city}
                        </span>
                      </div>
                    </td>
                    <td className="px-gutter-md py-4 font-bold text-dark-brown tabular-nums whitespace-nowrap">
                      <span dir="ltr">{formatCurrency(row.totalSales)} ₪</span>
                    </td>
                    <td className="px-gutter-md py-4 font-medium text-[#B45309] tabular-nums whitespace-nowrap">
                      <span dir="ltr">{formatCurrency(row.commission)} ₪</span>
                    </td>
                    <td
                      className={`px-gutter-md py-4 font-bold tabular-nums whitespace-nowrap ${
                        isNegative ? 'text-error' : 'text-[#166534]'
                      }`}
                    >
                      <span dir="ltr">{formatCurrency(row.amountToPay)} ₪</span>
                    </td>
                    <td className="px-gutter-md py-4 text-on-surface-variant tabular-nums whitespace-nowrap">
                      <span dir="ltr">{formatCurrency(row.paidAmount)} ₪</span>
                    </td>
                    <td className="px-gutter-md py-4 whitespace-nowrap">
                      {canPay ? (
                        <button
                          type="button"
                          onClick={() => onMarkPaid(row.artisan.id, row.amountToPay)}
                          className="inline-flex items-center gap-1.5 bg-[#166534] text-white font-label text-label-sm px-4 py-2 rounded-md hover:opacity-90 active:scale-[0.97] transition-all cursor-pointer"
                        >
                          <CheckIcon className="w-4 h-4" />
                          <span>تم الدفع</span>
                        </button>
                      ) : isNegative ? (
                        <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#FEE2E2] text-error font-label text-label-sm">
                          رصيد سالب (مسترد)
                        </span>
                      ) : fullyPaid ? (
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#DCFCE7] text-[#166534] font-label text-label-sm">
                          <CheckIcon className="w-3.5 h-3.5" />
                          <span>مدفوع بالكامل</span>
                        </span>
                      ) : (
                        <button
                          type="button"
                          disabled
                          className="inline-flex items-center px-4 py-2 rounded-md bg-surface-container text-outline font-label text-label-sm cursor-not-allowed"
                        >
                          تم الدفع
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* بطاقات المدفوعات للجوال */}
      <div className="flex flex-col gap-gutter-md md:hidden">
        {sortedRows.map((row) => {
          const canPay = row.amountToPay > 0;
          const fullyPaid = row.totalSales > 0 && row.amountToPay === 0;
          return (
            <article
              key={row.artisan.id}
              className="bg-surface-container-low rounded-xl p-gutter-md shadow-warm border border-outline-variant/60 flex flex-col gap-3 text-start"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h2 className="font-title font-bold text-body-md text-dark-brown truncate">
                    {row.artisan.name}
                  </h2>
                  <p className="text-label-sm text-on-surface-variant">
                    {row.artisan.craft} · {row.artisan.city}
                  </p>
                </div>
                {fullyPaid && (
                  <span className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#DCFCE7] text-[#166534] font-label text-label-sm">
                    مدفوع
                  </span>
                )}
              </div>

              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-outline-variant/40 text-center">
                <div className="bg-surface rounded-lg p-2">
                  <span className="block text-[11px] text-on-surface-variant">المبيعات</span>
                  <span dir="ltr" className="font-bold text-label-md text-dark-brown tabular-nums">
                    {formatCurrency(row.totalSales)} ₪
                  </span>
                </div>
                <div className="bg-surface rounded-lg p-2">
                  <span className="block text-[11px] text-on-surface-variant">العمولة 10%</span>
                  <span dir="ltr" className="font-bold text-label-md text-[#B45309] tabular-nums">
                    {formatCurrency(row.commission)} ₪
                  </span>
                </div>
                <div className="bg-surface rounded-lg p-2">
                  <span className="block text-[11px] text-on-surface-variant">المستحق</span>
                  <span
                    dir="ltr"
                    className={`font-bold text-label-md tabular-nums ${
                      row.amountToPay < 0 ? 'text-error' : 'text-[#166534]'
                    }`}
                  >
                    {formatCurrency(row.amountToPay)} ₪
                  </span>
                </div>
              </div>

              {canPay ? (
                <button
                  type="button"
                  onClick={() => onMarkPaid(row.artisan.id, row.amountToPay)}
                  className="w-full inline-flex items-center justify-center gap-1.5 bg-[#166534] text-white font-label text-label-md py-2.5 rounded-md hover:opacity-90 active:scale-[0.98] transition-all cursor-pointer"
                >
                  <CheckIcon className="w-4 h-4" />
                  <span>تم الدفع</span>
                </button>
              ) : (
                <div
                  className={`text-center font-label text-label-sm py-1 ${
                    row.amountToPay < 0 ? 'text-error' : 'text-on-surface-variant'
                  }`}
                >
                  {row.amountToPay < 0
                    ? 'رصيد سالب (مسترد)'
                    : fullyPaid
                      ? 'تم تسوية جميع المستحقات'
                      : 'لا توجد مبيعات مستحقة حالياً'}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
