import { css } from 'styled-components';

const variables = css`
  :root {
    /* Colors: ink background, cool grays, muted periwinkle accent. All text pairs pass 4.5:1. */
    --bg-deep: #0b0d10;
    --bg: #101317;
    --surface: #171b21;
    --border: #262c35;
    --shadow: rgba(5, 6, 8, 0.7);
    --text-faint: #4a525c;
    --text-muted: #98a1ac;
    --text-soft: #c2c8d0;
    --text: #e4e7eb;
    --text-strong: #f5f6f8;
    --accent: #a8b1d6;
    --accent-tint: rgba(168, 177, 214, 0.1);

    --font-sans: 'Inter Variable', 'Inter', system-ui, -apple-system, sans-serif;
    --font-mono: 'JetBrains Mono', ui-monospace, 'SF Mono', Menlo, monospace;

    --fz-xxs: 12px;
    --fz-xs: 13px;
    --fz-sm: 14px;
    --fz-md: 15px;
    --fz-lg: 17px;
    --fz-xl: 18px;
    --fz-xxl: 20px;
    --fz-heading: 28px;

    --border-radius: 8px;
    --nav-height: 100px;
    --nav-scroll-height: 70px;

    --tab-height: 42px;
    --tab-width: 120px;

    --easing: cubic-bezier(0.645, 0.045, 0.355, 1);
    --transition: all 0.25s cubic-bezier(0.645, 0.045, 0.355, 1);

    --hamburger-width: 30px;

    --ham-before: top 0.1s ease-in 0.25s, opacity 0.1s ease-in;
    --ham-before-active: top 0.1s ease-out, opacity 0.1s ease-out 0.12s;
    --ham-after: bottom 0.1s ease-in 0.25s, transform 0.22s cubic-bezier(0.55, 0.055, 0.675, 0.19);
    --ham-after-active:
      bottom 0.1s ease-out, transform 0.22s cubic-bezier(0.215, 0.61, 0.355, 1) 0.12s;
  }
`;

export default variables;
