import { useEffect, type RefObject } from 'react';
import { srConfig } from '@/lib/config';
import sr from '@/lib/sr';
import usePrefersReducedMotion from './usePrefersReducedMotion';

/** Fades a section in as it scrolls into view, unless the visitor prefers reduced motion. */
const useReveal = (ref: RefObject<HTMLElement | null>, delay?: number): void => {
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !sr || !ref.current) {
      return;
    }
    sr.reveal(ref.current, srConfig(delay));
  }, [prefersReducedMotion, ref, delay]);
};

export default useReveal;
