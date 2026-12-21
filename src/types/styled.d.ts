import 'styled-components';
import type { Theme } from '@/styles/theme';

declare module 'styled-components' {
  // Declaration merging needs an interface; it adds our theme's shape to styled-components.
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  export interface DefaultTheme extends Theme {}
}
