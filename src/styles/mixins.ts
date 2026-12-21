import {
  css,
  type DefaultTheme,
  type FlattenInterpolation,
  type ThemeProps,
} from 'styled-components';

export type MixinName =
  | 'flexCenter'
  | 'flexBetween'
  | 'link'
  | 'inlineLink'
  | 'button'
  | 'smallButton'
  | 'bigButton'
  | 'ghostButton'
  | 'boxShadow'
  | 'fancyList'
  | 'resetList';

// Annotated (not inferred) because mixins read the theme, which contains the mixins.
export type Mixin = FlattenInterpolation<ThemeProps<DefaultTheme>>;

const button = css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--bg);
  background-color: var(--accent);
  border: 1px solid var(--accent);
  border-radius: var(--border-radius);
  font-family: var(--font-sans);
  font-size: var(--fz-sm);
  font-weight: 600;
  line-height: 1;
  text-decoration: none;
  padding: 0.875rem 1.25rem;
  transition: var(--transition);

  &:hover,
  &:focus-visible {
    color: var(--bg);
    background-color: var(--text);
    border-color: var(--text);
    transform: translateY(-1px);
  }
  &:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 3px;
  }
  &:after {
    display: none !important;
  }
`;

const mixins: Readonly<Record<MixinName, Mixin>> = {
  /** Secondary action: outlined, same size as bigButton. */
  ghostButton: css`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: var(--text);
    background-color: transparent;
    border: 1px solid var(--border);
    border-radius: var(--border-radius);
    font-family: var(--font-sans);
    font-size: var(--fz-md);
    font-weight: 500;
    line-height: 1;
    text-decoration: none;
    padding: 1rem 1.5rem;
    transition: var(--transition);

    &:hover,
    &:focus-visible {
      color: var(--text-strong);
      border-color: var(--accent);
      transform: translateY(-1px);
    }
    &:focus-visible {
      outline: 2px solid var(--accent);
      outline-offset: 3px;
    }
  `,

  flexCenter: css`
    display: flex;
    justify-content: center;
    align-items: center;
  `,

  flexBetween: css`
    display: flex;
    justify-content: space-between;
    align-items: center;
  `,

  link: css`
    display: inline-block;
    text-decoration: none;
    text-decoration-skip-ink: auto;
    color: inherit;
    position: relative;
    transition: var(--transition);

    &:hover,
    &:focus-visible {
      color: var(--accent);
      outline: 0;
    }
  `,

  inlineLink: css`
    display: inline-block;
    position: relative;
    color: var(--accent);
    transition: var(--transition);

    &:hover,
    &:focus-visible {
      color: var(--accent);
      outline: 0;
      &:after {
        width: 100%;
      }
      & > * {
        color: var(--accent) !important;
        transition: var(--transition);
      }
    }
    &:after {
      content: '';
      display: block;
      width: 0;
      height: 1px;
      position: relative;
      bottom: 0.37em;
      background-color: var(--accent);
      opacity: 0.5;
      @media (prefers-reduced-motion: no-preference) {
        transition: var(--transition);
      }
    }
  `,

  button,

  smallButton: css`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: var(--bg);
    background-color: var(--accent);
    border: 1px solid var(--accent);
    border-radius: var(--border-radius);
    font-family: var(--font-sans);
    font-size: var(--fz-xs);
    font-weight: 600;
    line-height: 1;
    text-decoration: none;
    padding: 0.625rem 1rem;
    transition: var(--transition);

    &:hover,
    &:focus-visible {
      color: var(--bg);
      background-color: var(--text);
      border-color: var(--text);
      transform: translateY(-1px);
    }
    &:focus-visible {
      outline: 2px solid var(--accent);
      outline-offset: 3px;
    }
    &:after {
      display: none !important;
    }
  `,

  bigButton: css`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: var(--bg);
    background-color: var(--accent);
    border: 1px solid var(--accent);
    border-radius: var(--border-radius);
    font-family: var(--font-sans);
    font-size: var(--fz-md);
    font-weight: 600;
    line-height: 1;
    text-decoration: none;
    padding: 1rem 1.5rem;
    transition: var(--transition);

    &:hover,
    &:focus-visible {
      color: var(--bg);
      background-color: var(--text);
      border-color: var(--text);
      transform: translateY(-1px);
    }
    &:focus-visible {
      outline: 2px solid var(--accent);
      outline-offset: 3px;
    }
    &:after {
      display: none !important;
    }
  `,

  boxShadow: css`
    box-shadow: 0 10px 30px -15px var(--shadow);
    transition: var(--transition);

    &:hover,
    &:focus-visible {
      box-shadow: 0 20px 30px -15px var(--shadow);
    }
  `,

  fancyList: css`
    padding: 0;
    margin: 0;
    list-style: none;
    font-size: var(--fz-lg);
    li {
      position: relative;
      padding-left: 30px;
      margin-bottom: 10px;
      &:before {
        content: '▹';
        position: absolute;
        left: 0;
        color: var(--accent);
      }
    }
  `,

  resetList: css`
    list-style: none;
    padding: 0;
    margin: 0;
  `,
};

export default mixins;
