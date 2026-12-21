/** Turns a 6-digit hex color like "#ad6e54" into an rgba() string. */
export const hex2rgba = (hex: string, alpha = 1): string => {
  const pairs = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex);
  if (!pairs) {
    throw new Error(`Not a 6-digit hex color: ${hex}`);
  }
  const [r, g, b] = pairs.slice(1).map(x => parseInt(x, 16));
  return `rgba(${String(r)},${String(g)},${String(b)},${String(alpha)})`;
};

export const navDelay = 1000;
export const loaderDelay = 2000;

export const KEY_CODES = {
  ARROW_UP: 'ArrowUp',
  ARROW_DOWN: 'ArrowDown',
  ARROW_LEFT: 'ArrowLeft',
  ARROW_RIGHT: 'ArrowRight',
  HOME: 'Home',
  END: 'End',
  ESCAPE: 'Escape',
  TAB: 'Tab',
} as const;
