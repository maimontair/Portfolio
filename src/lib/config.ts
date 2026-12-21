import type { IconName } from '@/components/icons/Icon';

export const email = 'tairlarson@gmail.com';

export interface SocialLink {
  readonly name: IconName;
  readonly label: string;
  readonly url: string;
}

export const socialMedia: readonly SocialLink[] = [
  { name: 'GitHub', label: 'GitHub', url: 'https://github.com/maimontair' },
  { name: 'Linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/tair-larson-99140a168' },
];

export interface NavLink {
  readonly name: string;
  readonly url: string;
}

export const navLinks: readonly NavLink[] = [
  { name: 'About', url: '/#about' },
  { name: 'Experience', url: '/#jobs' },
  { name: 'Contact', url: '/#contact' },
];

export const resumeUrl = '/resume.pdf';

// Shared with gatsby-config.mjs (manifest colors), so it lives in JSON.
export { default as colors } from './colors.json';

export const srConfig = (
  delay = 200,
  viewFactor = 0.25,
): scrollReveal.ScrollRevealObjectOptions => ({
  origin: 'bottom',
  distance: '20px',
  duration: 500,
  delay,
  rotate: { x: 0, y: 0, z: 0 },
  opacity: 0,
  scale: 1,
  easing: 'cubic-bezier(0.645, 0.045, 0.355, 1)',
  mobile: true,
  reset: false,
  useDelay: 'always',
  viewFactor,
  viewOffset: { top: 0, right: 0, bottom: 0, left: 0 },
});
