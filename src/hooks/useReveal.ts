import { useEffect, type RefObject } from 'react';
import usePrefersReducedMotion from './usePrefersReducedMotion';

// Start the fade a little before the section reaches the screen, so a fast scroll never lands
// on an empty, still-hidden section.
const PRELOAD_MARGIN = '0px 0px 25% 0px';

/**
 * Fades a section in as it nears the viewport, unless the visitor prefers reduced motion.
 * The hidden state is set here, in the browser, so the server-rendered page and visitors
 * without JavaScript always see the content.
 */
const useReveal = (ref: RefObject<HTMLElement | null>): void => {
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (prefersReducedMotion || !el || typeof IntersectionObserver === 'undefined') {
      return;
    }

    el.dataset.reveal = 'hidden';
    const observer = new IntersectionObserver(
      entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          el.dataset.reveal = 'shown';
          observer.disconnect();
        }
      },
      { rootMargin: PRELOAD_MARGIN },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, [prefersReducedMotion, ref]);
};

export default useReveal;
