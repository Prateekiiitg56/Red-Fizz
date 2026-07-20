import { useEffect } from 'react';

/**
 * useReveal — scroll-triggered reveal animations, built on native
 * IntersectionObserver instead of GSAP ScrollTrigger.
 *
 * Why: ScrollTrigger's start/end positions are calculated relative to the
 * document at the moment it's set up. If that happens before the page's
 * real layout settles (images, fonts, dynamic content), trigger points
 * can be miscalculated — and since gsap.from() sets the hidden state
 * immediately but the "reveal" tween only plays once its trigger fires,
 * content can end up permanently stuck at opacity:0. That's what was
 * happening on Home/Products/About.
 *
 * IntersectionObserver has no such setup-order dependency — it just
 * watches real layout as it exists right now, continuously.
 *
 * Usage:
 *   const mainRef = useRef(null);
 *   useReveal(mainRef);
 *   <main ref={mainRef}>
 *     <div className="reveal">...</div>
 *     <div className="reveal-left">...</div>
 *   </main>
 *
 * Safety net: if IntersectionObserver isn't supported, or elements are
 * somehow never intersected (e.g. hidden container), everything is
 * revealed after a 3s fallback timer. Content should never be
 * permanently invisible.
 */
export default function useReveal(containerRef, selector = '.reveal, .reveal-left, .reveal-right, .reveal-scale') {
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const els = root.querySelectorAll(selector);
    if (!els.length) return;

    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
    );

    els.forEach((el) => observer.observe(el));

    const fallback = setTimeout(() => {
      els.forEach((el) => el.classList.add('is-visible'));
    }, 3000);

    return () => {
      observer.disconnect();
      clearTimeout(fallback);
    };
  }, [containerRef, selector]);
}
