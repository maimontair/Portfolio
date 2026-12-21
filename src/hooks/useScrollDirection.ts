import { useEffect, useState } from 'react';

export type ScrollDirection = 'up' | 'down';

interface Options {
  readonly initialDirection: ScrollDirection;
  readonly thresholdPixels?: number;
}

const useScrollDirection = ({ initialDirection, thresholdPixels = 0 }: Options) => {
  const [scrollDir, setScrollDir] = useState<ScrollDirection>(initialDirection);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let ticking = false;

    const updateScrollDir = () => {
      const scrollY = window.scrollY;
      ticking = false;
      if (Math.abs(scrollY - lastScrollY) < thresholdPixels) {
        return;
      }
      setScrollDir(scrollY > lastScrollY ? 'down' : 'up');
      lastScrollY = Math.max(scrollY, 0);
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScrollDir);
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, [thresholdPixels]);

  return scrollDir;
};

export default useScrollDirection;
