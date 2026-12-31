import { products } from './market';

// بيانات تجريبية لإحصائيات لوحة التحكم
export const overviewStats = [
  { id: 'artisans', label: 'إجمالي الحرفيين', value: '12', accent: 'brown' },
  { id: 'products', label: 'إجمالي المنتجات', value: '21', accent: 'green' },
  { id: 'sales', label: 'إجمالي المبيعات', value: '3,450 شيكل', accent: 'primary' },
  { id: 'ordersToday', label: 'الطلبات اليوم', value: '8', accent: 'green' },
];

// بيانات الحرفيين التجريبية (12 حرفياً)
export const initialArtisans = [
  { id: 1, name: 'فاطمة المصري', craft: 'تطريز', city: 'غزة', phone: '0599123401', productsCount: 4, totalSales: 680, status: 'نشط' },
  { id: 2, name: 'محمود أبو سليم', craft: 'فخار', city: 'غزة', phone: '0599123402', productsCount: 5, totalSales: 790, status: 'نشط' },
  { id: 3, name: 'مرسم نادية وأخواتها', craft: 'خشب زيتون وسلال', city: 'خان يونس', phone: '0599123403', productsCount: 6, totalSales: 840, status: 'نشط' },
  { id: 4, name: 'ورشة دار الزيت', craft: 'زيت زيتون وصابون', city: 'دير البلح', phone: '0599123404', productsCount: 4, totalSales: 520, status: 'نشط' },
  { id: 5, name: 'خالد الشريف', craft: 'فخار', city: 'جباليا', phone: '0599123405', productsCount: 3, totalSales: 210, status: 'نشط' },
  { id: 6, name: 'أمل قديح', craft: 'تطريز', city: 'رفح', phone: '0599123406', productsCount: 2, totalSales: 185, status: 'نشط' },
  { id: 7, name: 'مخبز البركة البيتي', craft: 'مخبوزات', city: 'النصيرات', phone: '0599123407', productsCount: 3, totalSales: 410, status: 'نشط' },
  { id: 8, name: 'مناحل الريف', craft: 'عسل ومواد غذائية', city: 'بيت لاهيا', phone: '0599123408', productsCount: 2, totalSales: 340, status: 'نشط' },
  { id: 9, name: 'سعاد النجار', craft: 'سلال قش', city: 'خان يونس', phone: '0599123409', productsCount: 2, totalSales: 165, status: 'معلق' },
  { id: 10, name: 'إبراهيم عودة', craft: 'خشب زيتون', city: 'دير البلح', phone: '0599123410', productsCount: 2, totalSales: 270, status: 'نشط' },
  { id: 11, name: 'هناء أبو طير', craft: 'صابون وعناية', city: 'رفح', phone: '0599123411', productsCount: 3, totalSales: 225, status: 'نشط' },
  { id: 12, name: 'مصطفى البحيصي', craft: 'فخار', city: 'النصيرات', phone: '0599123412', productsCount: 1, totalSales: 95, status: 'معلق' },
];

// إثراء المنتجات الـ21 الحقيقية بالمخزون وعدد المبيعات التجريبي
const stockById = {
  1: { stock: 24, sold: 38 },
  2: { stock: 40, sold: 44 },
  3: { stock: 12, sold: 27 },
  4: { stock: 18, sold: 22 },
  5: { stock: 30, sold: 19 },
  6: { stock: 28, sold: 25 },
  7: { stock: 55, sold: 61 },
  8: { stock: 32, sold: 34 },
  9: { stock: 14, sold: 16 },
  10: { stock: 9, sold: 42 },
  11: { stock: 16, sold: 29 },
  12: { stock: 46, sold: 31 },
  13: { stock: 7, sold: 18 },
  14: { stock: 11, sold: 14 },
  15: { stock: 5, sold: 21 },
  16: { stock: 8, sold: 26 },
  17: { stock: 6, sold: 24 },
  18: { stock: 13, sold: 17 },
  19: { stock: 10, sold: 15 },
  20: { stock: 15, sold: 20 },
  21: { stock: 9, sold: 16 },
};

export const adminProducts = products.map((product) => ({
  ...product,
  stock: stockById[product.id]?.stock ?? 10,
  sold: stockById[product.id]?.sold ?? 5,
}));

// حالات الطلبات المعتمدة
export const ORDER_STATUSES = ['جديد', 'قيد التجهيز', 'تم التوصيل', 'ملغي'];

// بيانات الطلبات التجريبية
export const initialOrders = [
  {
    id: 'GM-1048',
    customer: 'محمد عبد الله',
    city: 'غزة',
    productsSummary: 'زيت زيتون بلدي فاخر × 1، زعتر بلدي × 2',
    total: 99,
    status: 'جديد',
    date: 'اليوم، 10:25 ص',
  },
  {
    id: 'GM-1047',
    customer: 'آية سالم',
    city: 'خان يونس',
    productsSummary: 'مخدة تطريز فلسطيني × 1، شنطة تطريز يدوي × 1',
    total: 155,
    status: 'جديد',
    date: 'اليوم، 09:40 ص',
  },
  {
    id: 'GM-1046',
    customer: 'يوسف حمدان',
    city: 'دير البلح',
    productsSummary: 'طقم فناجين فخار (6 قطع) × 1',
    total: 90,
    status: 'قيد التجهيز',
    date: 'اليوم، 08:55 ص',
  },
  {
    id: 'GM-1045',
    customer: 'ريم أبو شعبان',
    city: 'النصيرات',
    productsSummary: 'عسل طبيعي 500غ × 1، معمول تمر 1 كغ × 1',
    total: 120,
    status: 'قيد التجهيز',
    date: 'أمس، 06:15 م',
  },
  {
    id: 'GM-1044',
    customer: 'أحمد زقوت',
    city: 'جباليا',
    productsSummary: 'صابون نابلسي أصلي × 4، صابون غسيل بلدي × 2',
    total: 84,
    status: 'تم التوصيل',
    date: 'أمس، 03:30 م',
  },
  {
    id: 'GM-1043',
    customer: 'ندى الفرا',
    city: 'رفح',
    productsSummary: 'سلة قش خوص كبيرة × 1، لوح تقطيع خشب زيتون × 1',
    total: 115,
    status: 'تم التوصيل',
    date: '29 ديسمبر',
  },
  {
    id: 'GM-1042',
    customer: 'عمر الدلو',
    city: 'بيت لاهيا',
    productsSummary: 'صحن فخار مزخرف × 2',
    total: 90,
    status: 'ملغي',
    date: '28 ديسمبر',
  },
  {
    id: 'GM-1041',
    customer: 'لينا مهنا',
    city: 'غزة',
    productsSummary: 'تمر مجدول فاخر × 1، طحينية بلدية × 1',
    total: 68,
    status: 'تم التوصيل',
    date: '28 ديسمبر',
  },
];

// مبيعات آخر 7 أيام (للمخطط العمودي)
export const weeklySales = [
  { day: 'السبت', amount: 340 },
  { day: 'الأحد', amount: 460 },
  { day: 'الإثنين', amount: 390 },
  { day: 'الثلاثاء', amount: 520 },
  { day: 'الأربعاء', amount: 480 },
  { day: 'الخميس', amount: 690 },
  { day: 'الجمعة', amount: 570 },
];

// توزيع المبيعات حسب الفئة (للمخطط الدائري)
export const salesByCategory = [
  { label: 'أكل', value: 45, amount: 1552, color: '#166534' },
  { label: 'فخار', value: 30, amount: 1035, color: '#78350F' },
  { label: 'تطريز', value: 25, amount: 863, color: '#B45309' },
];

// أفضل 3 منتجات مبيعاً من قائمة المنتجات الحقيقية
export const topSellingProducts = [...adminProducts]
  .sort((a, b) => b.sold - a.sold)
  .slice(0, 3);
