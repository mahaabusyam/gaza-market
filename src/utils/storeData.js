import { initialArtisans } from '../data/adminDemo';
import { products } from '../data/market';

export const ADMIN_WHATSAPP_NUMBER = '970590000000';
export const PLATFORM_COMMISSION_RATE = 0.1;
export const DELIVERY_FEE = 20;

export const ORDERS_STORAGE_KEY = 'gaza_market_orders_v1';
export const ARTISANS_STORAGE_KEY = 'gaza_market_artisans_v1';
export const PAYOUTS_STORAGE_KEY = 'gaza_market_payouts_v1';
export const ORDERS_UPDATED_EVENT = 'gaza_market_orders_updated';
export const ARTISANS_UPDATED_EVENT = 'gaza_market_artisans_updated';
export const PAYOUTS_UPDATED_EVENT = 'gaza_market_payouts_updated';

// تنسيق الأرقام بالشيكل بدقة عشرية نظيفة
export function formatCurrency(amount) {
  const numeric = Number(amount) || 0;
  return Number.isInteger(numeric)
    ? numeric.toLocaleString('en-US')
    : numeric.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// تقريب المبالغ المالية إلى منزلتين عشريتين
export function roundMoney(amount) {
  return Math.round((Number(amount) || 0) * 100) / 100;
}

// توحيد رقم الجوال لتسهيل المطابقة عند تسجيل دخول الحرفي
export function normalizePhone(phone) {
  const normalizedDigits = String(phone || '').replace(/[٠-٩]/g, (d) =>
    String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))
  );
  const digits = normalizedDigits.replace(/\D/g, '');
  if (digits.startsWith('970') && digits.length > 9) {
    return `0${digits.slice(3)}`;
  }
  if (digits.startsWith('972') && digits.length > 9) {
    return `0${digits.slice(3)}`;
  }
  if (digits.length === 9 && digits.startsWith('5')) {
    return `0${digits}`;
  }
  return digits;
}

// تنسيق التاريخ والوقت بالعربية
export function formatArabicOrderDate(isoString) {
  const date = isoString ? new Date(isoString) : new Date();
  if (Number.isNaN(date.getTime())) {
    return 'الآن';
  }
  const now = new Date();
  const isToday =
    date.getFullYear() === now.getFullYear() &&
    date.getMonth() === now.getMonth() &&
    date.getDate() === now.getDate();

  const timeText = date.toLocaleTimeString('ar-EG', {
    hour: '2-digit',
    minute: '2-digit',
  });

  if (isToday) {
    return `اليوم، ${timeText}`;
  }

  const dayText = date.toLocaleDateString('ar-EG', {
    day: 'numeric',
    month: 'long',
  });
  return `${dayText}، ${timeText}`;
}

// قراءة الطلبات الحقيقية من localStorage
export function loadOrders() {
  try {
    const raw = window.localStorage.getItem(ORDERS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

// حفظ الطلبات الحقيقية في localStorage وإشعار الواجهات
export function saveOrders(orders) {
  try {
    window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    window.dispatchEvent(new CustomEvent(ORDERS_UPDATED_EVENT, { detail: orders }));
  } catch {
    // تجاهل أخطاء مساحة التخزين إن وجدت
  }
}

// إنشاء وحفظ طلب جديد من صفحة إتمام الطلب
export function createOrderFromCheckout({ items, customer, subtotal, deliveryFee = DELIVERY_FEE }) {
  const existing = loadOrders();
  const nextSeq = 1001 + existing.length;
  const orderId = `GM-${nextSeq}`;
  const createdAt = new Date().toISOString();

  const orderItems = items.map(({ product, quantity }) => ({
    productId: product.id,
    name: product.name,
    price: Number(product.price) || 0,
    quantity: Number(quantity) || 1,
    category: product.category,
    artisanId: product.artisanId ?? null,
    artisanName: product.artisanName || 'سوق غزة',
    image: product.image || '',
  }));

  const productsSummary = orderItems
    .map((item) => `${item.name} × ${item.quantity}`)
    .join('، ');

  const computedSubtotal = roundMoney(
    typeof subtotal === 'number'
      ? subtotal
      : orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  );
  const total = roundMoney(computedSubtotal + deliveryFee);

  const newOrder = {
    id: orderId,
    customer: customer.fullName.trim(),
    phone: customer.phone.trim(),
    city: customer.city.trim(),
    address: customer.address.trim(),
    notes: customer.notes.trim(),
    items: orderItems,
    productsSummary,
    subtotal: computedSubtotal,
    deliveryFee,
    total,
    status: 'جديد',
    createdAt,
    date: formatArabicOrderDate(createdAt),
  };

  saveOrders([newOrder, ...existing]);
  return newOrder;
}

// بناء رابط واتساب للإدارة مع كافة تفاصيل الطلب
export function buildOrderWhatsAppUrl(order) {
  const lines = Array.isArray(order.items) && order.items.length > 0
    ? order.items
        .map(
          (item) =>
            `- ${item.name} × ${item.quantity} = ${roundMoney(item.price * item.quantity).toFixed(2)} شيكل`
        )
        .join('\n')
    : order.productsSummary || '';

  const subtotalText =
    typeof order.subtotal === 'number'
      ? `${roundMoney(order.subtotal).toFixed(2)} شيكل`
      : `${roundMoney(order.total).toFixed(2)} شيكل`;
  const deliveryText =
    typeof order.deliveryFee === 'number'
      ? `${roundMoney(order.deliveryFee).toFixed(2)} شيكل`
      : `${DELIVERY_FEE.toFixed(2)} شيكل`;

  const message =
    `طلب جديد من سوق غزة (${order.id}):\n\n` +
    `${lines}\n\n` +
    `المجموع الفرعي: ${subtotalText}\n` +
    `رسوم التوصيل: ${deliveryText}\n` +
    `الاسم: ${order.customer}\n` +
    `الجوال: ${order.phone || 'غير متوفر'}\n` +
    `المدينة: ${order.city}\n` +
    `العنوان: ${order.address || 'غير متوفر'}\n` +
    `الملاحظات: ${order.notes || 'لا توجد'}\n\n` +
    `الإجمالي: ${roundMoney(order.total).toFixed(2)} شيكل`;

  return `https://wa.me/${ADMIN_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

// قراءة قائمة الحرفيين من localStorage (تبدأ بالبيانات الأساسية)
export function loadArtisans() {
  try {
    const raw = window.localStorage.getItem(ARTISANS_STORAGE_KEY);
    if (!raw) return initialArtisans;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : initialArtisans;
  } catch {
    return initialArtisans;
  }
}

export function saveArtisans(artisans) {
  try {
    window.localStorage.setItem(ARTISANS_STORAGE_KEY, JSON.stringify(artisans));
    window.dispatchEvent(new CustomEvent(ARTISANS_UPDATED_EVENT, { detail: artisans }));
  } catch {
    // تجاهل أخطاء مساحة التخزين إن وجدت
  }
}

// قراءة سجل المدفوعات للحرفيين من localStorage: { [artisanId]: { paidAmount, lastPaidAt } }
export function loadPayouts() {
  try {
    const raw = window.localStorage.getItem(PAYOUTS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function savePayouts(payouts) {
  try {
    window.localStorage.setItem(PAYOUTS_STORAGE_KEY, JSON.stringify(payouts));
    window.dispatchEvent(new CustomEvent(PAYOUTS_UPDATED_EVENT, { detail: payouts }));
  } catch {
    // تجاهل أخطاء مساحة التخزين إن وجدت
  }
}

// تسجيل دفعة لحرفي معين وتحديث الرصيد
export function markArtisanPaid(artisanId, amountToPay) {
  const current = loadPayouts();
  const prevPaid = Number(current[artisanId]?.paidAmount) || 0;
  const next = {
    ...current,
    [artisanId]: {
      paidAmount: roundMoney(prevPaid + (Number(amountToPay) || 0)),
      lastPaidAt: new Date().toISOString(),
    },
  };
  savePayouts(next);
  return next;
}

// التحقق هل الطلب محسوب اليوم حسب التوقيت المحلي
export function isOrderToday(order) {
  if (!order?.createdAt) return false;
  const date = new Date(order.createdAt);
  if (Number.isNaN(date.getTime())) return false;
  const now = new Date();
  return (
    date.getFullYear() === now.getFullYear() &&
    date.getMonth() === now.getMonth() &&
    date.getDate() === now.getDate()
  );
}

// مطابقة عنصر طلب مع حرفي معين
export function doesItemBelongToArtisan(item, artisan) {
  if (!item || !artisan) return false;
  if (item.artisanId !== null && item.artisanId !== undefined) {
    return Number(item.artisanId) === Number(artisan.id);
  }
  return Boolean(item.artisanName) && item.artisanName === artisan.name;
}

// مطابقة منتج من الكتالوج مع حرفي معين
export function doesProductBelongToArtisan(product, artisan) {
  if (!product || !artisan) return false;
  if (product.artisanId !== null && product.artisanId !== undefined) {
    return Number(product.artisanId) === Number(artisan.id);
  }
  return Boolean(product.artisanName) && product.artisanName === artisan.name;
}

// حساب إحصائيات المبيعات الحقيقية لكل منتج
export function computeProductSalesMap(orders) {
  const map = {};
  for (const order of orders) {
    if (order.status === 'ملغي' || !Array.isArray(order.items)) continue;
    for (const item of order.items) {
      const id = item.productId;
      if (id === undefined || id === null) continue;
      map[id] = (map[id] || 0) + (Number(item.quantity) || 0);
    }
  }
  return map;
}

// إحصائيات المبيعات والعمولة والمستحقات لكل حرفي
export function computeArtisanFinancials(artisan, orders, payouts = {}) {
  let totalSales = 0;
  let unitsSold = 0;
  const relatedOrders = [];

  for (const order of orders) {
    if (!Array.isArray(order.items)) continue;
    const matchedItems = order.items.filter((item) => doesItemBelongToArtisan(item, artisan));
    if (matchedItems.length === 0) continue;

    const orderItemsTotal = roundMoney(
      matchedItems.reduce((sum, item) => sum + (Number(item.price) || 0) * (Number(item.quantity) || 0), 0)
    );
    const orderItemsQty = matchedItems.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);

    if (order.status === 'تم التوصيل') {
      totalSales = roundMoney(totalSales + orderItemsTotal);
      unitsSold += orderItemsQty;
    }

    relatedOrders.push({
      orderId: order.id,
      date: order.date || formatArabicOrderDate(order.createdAt),
      status: order.status,
      items: matchedItems,
      total: orderItemsTotal,
      city: order.city,
    });
  }

  const commission = roundMoney(totalSales * PLATFORM_COMMISSION_RATE);
  const netEarned = roundMoney(totalSales - commission);
  const paidAmount = roundMoney(Number(payouts[artisan.id]?.paidAmount) || 0);
  const lastPaidAt = payouts[artisan.id]?.lastPaidAt || null;
  const amountToPay = roundMoney(netEarned - paidAmount);
  const productsCount = products.filter((product) => doesProductBelongToArtisan(product, artisan)).length;

  return {
    totalSales,
    unitsSold,
    commission,
    netEarned,
    paidAmount,
    lastPaidAt,
    amountToPay,
    productsCount,
    relatedOrders,
  };
}

// حساب بيانات آخر 7 أيام للمخطط العمودي من الطلبات الحقيقية
const ARABIC_DAYS = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];

export function computeWeeklySales(orders) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const buckets = [];
  for (let offset = 6; offset >= 0; offset -= 1) {
    const dayDate = new Date(today);
    dayDate.setDate(today.getDate() - offset);
    buckets.push({
      key: `${dayDate.getFullYear()}-${dayDate.getMonth()}-${dayDate.getDate()}`,
      day: ARABIC_DAYS[dayDate.getDay()],
      amount: 0,
    });
  }

  const bucketByKey = new Map(buckets.map((bucket) => [bucket.key, bucket]));
  for (const order of orders) {
    if (order.status === 'ملغي' || !order.createdAt) continue;
    const orderDate = new Date(order.createdAt);
    if (Number.isNaN(orderDate.getTime())) continue;
    const key = `${orderDate.getFullYear()}-${orderDate.getMonth()}-${orderDate.getDate()}`;
    const target = bucketByKey.get(key);
    if (target) {
      target.amount = roundMoney(target.amount + (Number(order.total) || 0));
    }
  }

  return buckets;
}

// حساب المبيعات حسب الفئة للمخطط الدائري من الطلبات الحقيقية
const CATEGORY_COLORS = {
  'حرف يدوية': '#78350F',
  'مواد غذائية': '#166534',
  عناية: '#B45309',
  مخبوزات: '#D97706',
  منظفات: '#4B5563',
};

export function computeSalesByCategory(orders) {
  const totals = {};
  let grandTotal = 0;

  for (const order of orders) {
    if (order.status === 'ملغي' || !Array.isArray(order.items)) continue;
    for (const item of order.items) {
      const cat = item.category || 'أخرى';
      const lineTotal = (Number(item.price) || 0) * (Number(item.quantity) || 0);
      totals[cat] = roundMoney((totals[cat] || 0) + lineTotal);
      grandTotal = roundMoney(grandTotal + lineTotal);
    }
  }

  if (grandTotal <= 0) {
    return { grandTotal: 0, segments: [] };
  }

  const segments = Object.entries(totals)
    .map(([label, amount]) => ({
      label,
      amount,
      value: Math.round((amount / grandTotal) * 100),
      color: CATEGORY_COLORS[label] || '#78350F',
    }))
    .sort((a, b) => b.amount - a.amount);

  return { grandTotal, segments };
}

// حساب أفضل 3 منتجات مبيعاً من الطلبات الحقيقية
export function computeTopSellingProducts(orders) {
  const salesMap = computeProductSalesMap(orders);
  return products
    .map((product) => ({
      ...product,
      sold: salesMap[product.id] || 0,
    }))
    .filter((product) => product.sold > 0)
    .sort((a, b) => b.sold - a.sold)
    .slice(0, 3);
}
