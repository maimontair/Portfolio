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
