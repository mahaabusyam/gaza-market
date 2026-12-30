import { useEffect, useRef, useState } from 'react';

// خطاف مراقبة ظهور العناصر أثناء التمرير باستخدام IntersectionObserver
export default function useScrollReveal(options = {}) {
  const { threshold = 0.12, rootMargin = '0px 0px -36px 0px' } = options;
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
