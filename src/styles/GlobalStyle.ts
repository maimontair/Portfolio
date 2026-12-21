import { createGlobalStyle } from 'styled-components';
import base from './base';
import elements from './elements';
import fonts from './fonts';
import TransitionStyles from './TransitionStyles';
import variables from './variables';

const GlobalStyle = createGlobalStyle`
  ${fonts};
  ${variables};
  ${base};
  ${elements};
  .gatsby-image-outer-wrapper {
    height: 100%;
  }

  ${TransitionStyles};
`;

export default GlobalStyle;
