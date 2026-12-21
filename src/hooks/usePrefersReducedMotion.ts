import { useEffect, useState } from 'react';

// https://www.joshwcomeau.com/snippets/react-hooks/use-prefers-reduced-motion/
const QUERY = '(prefers-reduced-motion: no-preference)';

// On the server we can't know, so render the calm version; the client corrects it before any
// animation runs.
const getInitialState = (): boolean =>
  typeof window === 'undefined' ? true : !window.matchMedia(QUERY).matches;

const usePrefersReducedMotion = (): boolean => {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(getInitialState);

  useEffect(() => {
    const mediaQueryList = window.matchMedia(QUERY);
    const listener = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(!event.matches);
    };
    mediaQueryList.addEventListener('change', listener);
    return () => {
      mediaQueryList.removeEventListener('change', listener);
    };
  }, []);

  return prefersReducedMotion;
};

export default usePrefersReducedMotion;
