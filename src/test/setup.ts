import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, vi } from 'vitest';

// jsdom has no matchMedia. Report "reduced motion" so components render without animations.
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: (query: string): MediaQueryList => ({
    matches: false,
    media: query,
    onchange: null,
    // The MediaQueryList type still lists these deprecated methods, so the stub must too.
    // eslint-disable-next-line @typescript-eslint/no-deprecated
    addListener: vi.fn(),
    // eslint-disable-next-line @typescript-eslint/no-deprecated
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(() => false),
  }),
});

// ScrollReveal needs real layout; tests don't.
vi.mock('@/lib/sr', () => ({ default: null }));

afterEach(() => {
  cleanup();
});
