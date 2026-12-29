import React, { useEffect, useRef, useState } from 'react';

/**
 * Lightweight scroll-reveal wrapper using IntersectionObserver.
 * Falls back immediately to visible if IO is unavailable or reduced motion is preferred.
 */
export default function Reveal({
  children,
  className = '',
  style = {},
  delay = 0,
  direction = 'up',
  as: Tag = 'div',
  threshold = 0.12,
  once = true
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return true;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return true;
    }
    return !('IntersectionObserver' in window);
  });

  useEffect(() => {
    if (visible && once) return;
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            if (once) observer.unobserve(entry.target);
          } else if (!once) {
            setVisible(false);
          }
        });
      },
      { threshold, rootMargin: '0px 0px -36px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, once, visible]);

  return (
    <Tag
      ref={ref}
      className={`reveal reveal-${direction} ${visible ? 'is-visible' : ''} ${className}`.trim()}
      style={{
        transitionDelay: delay ? `${delay}ms` : undefined,
        ...style
      }}
    >
      {children}
    </Tag>
  );
}
