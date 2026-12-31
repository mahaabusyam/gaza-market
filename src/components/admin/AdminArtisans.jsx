import { useState } from 'react';
import { CloseIcon, PlusIcon } from '../icons';
import { SearchIcon } from './AdminIcons';

const CITIES = ['غزة', 'خان يونس', 'رفح', 'دير البلح', 'النصيرات', 'جباليا', 'بيت لاهيا'];

export default function AdminArtisans({ artisans, onAddArtisan, onToggleStatus }) {
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    name: '',
    craft: '',
    city: 'غزة',
    phone: '',
  });
  const [formError, setFormError] = useState('');

  const query = search.trim().toLowerCase();
  const filteredArtisans = artisans.filter((artisan) => {
    if (!query) return true;
    return (
      artisan.name.toLowerCase().includes(query) ||
      artisan.craft.toLowerCase().includes(query) ||
      artisan.city.toLowerCase().includes(query) ||
      artisan.phone.includes(query)
    );
  });

  const handleAddSubmit = (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.craft.trim() || !form.phone.trim()) {
      setFormError('يرجى تعبئة الاسم والحرفة ورقم الجوال');
      return;
    }

    onAddArtisan({
      id: Date.now(),
      name: form.name.trim(),
      craft: form.craft.trim(),
      city: form.city,
      phone: form.phone.trim(),
      productsCount: 0,
      totalSales: 0,
      status: 'نشط',
    });

    setForm({ name: '', craft: '', city: 'غزة', phone: '' });
    setFormError('');
    setModalOpen(false);
  };

  return (
    <div className="flex flex-col gap-gutter-lg">
      {/* رأس القسم وأدوات البحث والإضافة */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
        <div className="text-start">
          <h1 className="font-headline font-bold text-headline-md md:text-headline-lg text-dark-brown">
            الحرفيين
          </h1>
          <p className="font-body text-body-sm text-on-surface-variant mt-1">
            إدارة حسابات الحرفيين المسجلين في سوق غزة
          </p>
        </div>

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary font-label text-label-md px-5 py-2.5 rounded-md shadow-cta hover:bg-dark-brown active:scale-[0.97] transition-all cursor-pointer shrink-0"
        >
          <PlusIcon className="w-4 h-4" />
          <span>إضافة حرفي</span>
        </button>
      </div>

      {/* شريط البحث */}
      <div className="relative max-w-md w-full">
        <span className="absolute start-3 top-1/2 -translate-y-1/2 text-outline pointer-events-none">
          <SearchIcon className="w-4 h-4" />
        </span>
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="ابحث بالاسم أو الحرفة أو المدينة أو الجوال..."
          aria-label="بحث في الحرفيين"
          className="w-full rounded-md bg-surface-container-low border border-outline-variant ps-10 pe-4 py-2.5 font-body text-body-sm text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
      </div>

      {/* جدول الحرفيين */}
      <div className="bg-surface-container-low rounded-xl shadow-warm border border-outline-variant/60 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] text-start border-collapse">
            <thead>
              <tr className="bg-surface-container/80 border-b border-outline-variant/50 text-on-surface-variant font-label text-label-sm">
                <th className="px-gutter-md py-3.5 text-start">الاسم</th>
                <th className="px-gutter-md py-3.5 text-start">الحرفة</th>
                <th className="px-gutter-md py-3.5 text-start">المدينة</th>
                <th className="px-gutter-md py-3.5 text-start">رقم الجوال</th>
                <th className="px-gutter-md py-3.5 text-start">عدد المنتجات</th>
                <th className="px-gutter-md py-3.5 text-start">إجمالي المبيعات</th>
                <th className="px-gutter-md py-3.5 text-start">الحالة</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/40 text-body-sm">
              {filteredArtisans.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-gutter-md py-gutter-xl text-center text-on-surface-variant"
                  >
                    لا توجد نتائج مطابقة للبحث
                  </td>
                </tr>
              ) : (
                filteredArtisans.map((artisan) => {
                  const isActive = artisan.status === 'نشط';
                  return (
                    <tr
                      key={artisan.id}
                      className="hover:bg-surface-container/40 transition-colors"
                    >
                      <td className="px-gutter-md py-3.5 font-bold text-dark-brown whitespace-nowrap">
                        {artisan.name}
                      </td>
                      <td className="px-gutter-md py-3.5 text-on-surface whitespace-nowrap">
                        {artisan.craft}
                      </td>
                      <td className="px-gutter-md py-3.5 text-on-surface-variant whitespace-nowrap">
                        {artisan.city}
                      </td>
                      <td className="px-gutter-md py-3.5 text-on-surface-variant whitespace-nowrap">
                        <span dir="ltr">{artisan.phone}</span>
                      </td>
                      <td className="px-gutter-md py-3.5 font-medium text-dark-brown tabular-nums whitespace-nowrap">
                        {artisan.productsCount}
                      </td>
                      <td className="px-gutter-md py-3.5 font-bold text-primary whitespace-nowrap">
                        <span dir="ltr">{artisan.totalSales.toLocaleString('en-US')} ₪</span>
                      </td>
                      <td className="px-gutter-md py-3.5 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => onToggleStatus(artisan.id)}
                          title="اضغط لتغيير الحالة"
                          className={`inline-flex items-center px-3 py-1 rounded-full font-label text-label-sm cursor-pointer transition-opacity hover:opacity-85 ${
                            isActive
                              ? 'bg-[#DCFCE7] text-[#166534]'
                              : 'bg-[#FFDBCA] text-[#78350F]'
                          }`}
                        >
                          {artisan.status}
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* نافذة إضافة حرفي جديد */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="إضافة حرفي جديد"
          className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-page-margin"
        >
          <div className="animate-dropdown-enter w-full max-w-md bg-surface-container-low rounded-xl shadow-warm-lg border border-outline-variant/60 p-gutter-lg flex flex-col gap-gutter-md text-start">
            <div className="flex items-center justify-between pb-gutter-sm border-b border-outline-variant/50">
              <h2 className="font-headline font-bold text-headline-md text-dark-brown">
                إضافة حرفي جديد
              </h2>
              <button
                type="button"
                onClick={() => {
                  setModalOpen(false);
                  setFormError('');
                }}
                aria-label="إغلاق"
                className="w-8 h-8 rounded-md inline-flex items-center justify-center text-on-surface-variant hover:bg-surface-container cursor-pointer"
              >
                <CloseIcon className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className="flex flex-col gap-gutter-sm">
              <div className="flex flex-col gap-1">
                <label htmlFor="new-artisan-name" className="font-label text-label-md text-dark-brown">
                  الاسم
                </label>
                <input
                  id="new-artisan-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, name: e.target.value }));
                    setFormError('');
                  }}
                  placeholder="الاسم الكامل للحرفي"
                  className="w-full rounded-md border border-outline-variant px-3 py-2.5 text-body-sm focus:outline-none focus:border-primary"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="new-artisan-craft" className="font-label text-label-md text-dark-brown">
                  الحرفة
                </label>
                <input
                  id="new-artisan-craft"
                  type="text"
                  value={form.craft}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, craft: e.target.value }));
                    setFormError('');
                  }}
                  placeholder="مثال: فخار، تطريز، خشب زيتون"
                  className="w-full rounded-md border border-outline-variant px-3 py-2.5 text-body-sm focus:outline-none focus:border-primary"
                />
              </div>

              <div className="grid grid-cols-2 gap-gutter-sm">
                <div className="flex flex-col gap-1">
                  <label htmlFor="new-artisan-city" className="font-label text-label-md text-dark-brown">
                    المدينة
                  </label>
                  <select
                    id="new-artisan-city"
                    value={form.city}
                    onChange={(e) => setForm((prev) => ({ ...prev, city: e.target.value }))}
                    className="w-full rounded-md border border-outline-variant px-3 py-2.5 text-body-sm bg-white focus:outline-none focus:border-primary"
                  >
                    {CITIES.map((city) => (
                      <option key={city} value={city}>
                        {city}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="new-artisan-phone" className="font-label text-label-md text-dark-brown">
                    رقم الجوال
                  </label>
                  <input
                    id="new-artisan-phone"
                    type="tel"
                    dir="ltr"
                    value={form.phone}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, phone: e.target.value }));
                      setFormError('');
                    }}
                    placeholder="059xxxxxxx"
                    className="w-full rounded-md border border-outline-variant px-3 py-2.5 text-body-sm text-start focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              {formError && (
                <p role="alert" className="font-body text-body-sm text-error">
                  {formError}
                </p>
              )}

              <div className="flex items-center gap-gutter-sm pt-2">
                <button
                  type="submit"
                  className="flex-1 bg-primary text-on-primary font-label text-label-md py-2.5 rounded-md shadow-cta hover:bg-dark-brown transition-colors cursor-pointer"
                >
                  حفظ الحرفي
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setModalOpen(false);
                    setFormError('');
                  }}
                  className="flex-1 bg-surface-container text-dark-brown font-label text-label-md py-2.5 rounded-md hover:bg-surface-container-high transition-colors cursor-pointer"
                >
                  إلغاء
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
