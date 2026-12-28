// Tair's monogram: "TL" inside a rounded square. The loader draws the same shapes in, stroke by stroke.
export const FRAME_PATH =
  'M30 8 H70 A22 22 0 0 1 92 30 V70 A22 22 0 0 1 70 92 H30 A22 22 0 0 1 8 70 V30 A22 22 0 0 1 30 8 Z';
export const LETTERS_PATH = 'M27 35 H51 M39 35 V66 M59 35 V66 H75';

const IconLogo = () => (
  <svg xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 100 100">
    <title>Tair Larson</title>
    <g
      fill="none"
      stroke="currentColor"
      strokeWidth="6"
      strokeLinecap="round"
      strokeLinejoin="round">
      <path d={FRAME_PATH} />
      <path d={LETTERS_PATH} />
    </g>
  </svg>
);

export default IconLogo;
