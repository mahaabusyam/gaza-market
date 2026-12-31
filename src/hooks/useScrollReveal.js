import { useEffect, useRef, useState } from 'react';

// خطاف مراقبة ظهور العناصر أثناء التمرير باستخدام IntersectionObserver
// نستخدم threshold: 0 حتى تظهر الأقسام الطويلة (مثل قسم المنتجات) على شاشات الجوال دون أن تعلق على opacity: 0
export default function useScrollReveal(options = {}) {
  const { threshold = 0, rootMargin = '0px 0px 40px 0px' } = options;
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) {
      return undefined;
    }

    // في حال عدم دعم IntersectionObserver يتم إظهار العنصر مباشرة
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setIsVisible(true);
      return undefined;
    }

    // إظهار فوري إذا كان القسم ظاهراً بالفعل عند التحميل أو بعد التمرير السريع
    const rect = element.getBoundingClientRect();
    if (rect.top < window.innerHeight + 40 && rect.bottom > 0) {
      setIsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold, rootMargin }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [threshold, rootMargin]);

  return [ref, isVisible];
}
