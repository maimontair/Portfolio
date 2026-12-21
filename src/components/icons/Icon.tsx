import IconAppStore from './appstore';
import IconBookmark from './bookmark';
import IconCodepen from './codepen';
import IconExternal from './external';
import IconFolder from './folder';
import IconFork from './fork';
import IconGitHub from './github';
import IconInstagram from './instagram';
import IconLinkedin from './linkedin';
import IconLoader from './loader';
import IconLogo from './logo';
import IconPlayStore from './playstore';
import IconStar from './star';
import IconTwitter from './twitter';

const icons = {
  AppStore: IconAppStore,
  Bookmark: IconBookmark,
  Codepen: IconCodepen,
  External: IconExternal,
  Folder: IconFolder,
  Fork: IconFork,
  GitHub: IconGitHub,
  Instagram: IconInstagram,
  Linkedin: IconLinkedin,
  Loader: IconLoader,
  Logo: IconLogo,
  PlayStore: IconPlayStore,
  Star: IconStar,
  Twitter: IconTwitter,
} as const;

export type IconName = keyof typeof icons;

interface IconProps {
  readonly name: IconName;
}

const Icon = ({ name }: IconProps) => {
  const Component = icons[name];
  return <Component />;
};

export default Icon;
