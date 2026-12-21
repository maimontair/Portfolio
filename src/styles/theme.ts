import mixins, { type Mixin, type MixinName } from './mixins';

export interface Theme {
  readonly mixins: Readonly<Record<MixinName, Mixin>>;
}

const theme: Theme = { mixins };

export default theme;
