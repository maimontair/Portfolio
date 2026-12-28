import { FRAME_PATH, LETTERS_PATH } from './logo';

/** The monogram, split so the loader can draw the frame and then fade the letters in. */
const IconLoader = () => (
  <svg id="logo" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <title>Loading</title>
    <g
      fill="none"
      stroke="currentColor"
      strokeWidth="6"
      strokeLinecap="round"
      strokeLinejoin="round">
      <path id="frame" d={FRAME_PATH} />
      <path id="letters" d={LETTERS_PATH} />
    </g>
  </svg>
);

export default IconLoader;
