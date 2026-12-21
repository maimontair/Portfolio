import { css } from 'styled-components';

import CalibreRegularWoff from '@/fonts/Calibre/Calibre-Regular.woff';
import CalibreRegularWoff2 from '@/fonts/Calibre/Calibre-Regular.woff2';
import CalibreMediumWoff from '@/fonts/Calibre/Calibre-Medium.woff';
import CalibreMediumWoff2 from '@/fonts/Calibre/Calibre-Medium.woff2';
import CalibreSemiboldWoff from '@/fonts/Calibre/Calibre-Semibold.woff';
import CalibreSemiboldWoff2 from '@/fonts/Calibre/Calibre-Semibold.woff2';

import CalibreRegularItalicWoff from '@/fonts/Calibre/Calibre-RegularItalic.woff';
import CalibreRegularItalicWoff2 from '@/fonts/Calibre/Calibre-RegularItalic.woff2';
import CalibreMediumItalicWoff from '@/fonts/Calibre/Calibre-MediumItalic.woff';
import CalibreMediumItalicWoff2 from '@/fonts/Calibre/Calibre-MediumItalic.woff2';
import CalibreSemiboldItalicWoff from '@/fonts/Calibre/Calibre-SemiboldItalic.woff';
import CalibreSemiboldItalicWoff2 from '@/fonts/Calibre/Calibre-SemiboldItalic.woff2';

import SFMonoRegularWoff from '@/fonts/SFMono/SFMono-Regular.woff';
import SFMonoRegularWoff2 from '@/fonts/SFMono/SFMono-Regular.woff2';
import SFMonoSemiboldWoff from '@/fonts/SFMono/SFMono-Semibold.woff';
import SFMonoSemiboldWoff2 from '@/fonts/SFMono/SFMono-Semibold.woff2';

import SFMonoRegularItalicWoff from '@/fonts/SFMono/SFMono-RegularItalic.woff';
import SFMonoRegularItalicWoff2 from '@/fonts/SFMono/SFMono-RegularItalic.woff2';
import SFMonoSemiboldItalicWoff from '@/fonts/SFMono/SFMono-SemiboldItalic.woff';
import SFMonoSemiboldItalicWoff2 from '@/fonts/SFMono/SFMono-SemiboldItalic.woff2';

type FontFiles = readonly [woff: string, woff2: string];
type Weights = Readonly<Partial<Record<400 | 500 | 600, FontFiles>>>;

interface FontFamily {
  readonly name: string;
  readonly normal: Weights;
  readonly italic: Weights;
}

const calibre: FontFamily = {
  name: 'Calibre',
  normal: {
    400: [CalibreRegularWoff, CalibreRegularWoff2],
    500: [CalibreMediumWoff, CalibreMediumWoff2],
    600: [CalibreSemiboldWoff, CalibreSemiboldWoff2],
  },
  italic: {
    400: [CalibreRegularItalicWoff, CalibreRegularItalicWoff2],
    500: [CalibreMediumItalicWoff, CalibreMediumItalicWoff2],
    600: [CalibreSemiboldItalicWoff, CalibreSemiboldItalicWoff2],
  },
};

const sfMono: FontFamily = {
  name: 'SF Mono',
  normal: {
    400: [SFMonoRegularWoff, SFMonoRegularWoff2],
    600: [SFMonoSemiboldWoff, SFMonoSemiboldWoff2],
  },
  italic: {
    400: [SFMonoRegularItalicWoff, SFMonoRegularItalicWoff2],
    600: [SFMonoSemiboldItalicWoff, SFMonoSemiboldItalicWoff2],
  },
};

const createFontFaces = (family: FontFamily, style: 'normal' | 'italic' = 'normal'): string =>
  Object.entries(family[style])
    .map(
      ([weight, [woff, woff2]]) => `
      @font-face {
        font-family: '${family.name}';
        src: url(${woff2}) format('woff2'),
            url(${woff}) format('woff');
        font-weight: ${weight};
        font-style: ${style};
        font-display: swap;
      }
    `,
    )
    .join('');

const Fonts = css`
  ${
    createFontFaces(calibre) +
    createFontFaces(calibre, 'italic') +
    createFontFaces(sfMono) +
    createFontFaces(sfMono, 'italic')
  }
`;

export default Fonts;
