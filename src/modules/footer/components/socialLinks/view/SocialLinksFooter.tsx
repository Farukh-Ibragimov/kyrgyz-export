import { TSLProps } from '../types/types';
import { IconInstagram, IconTelegram, IconYoutube } from '@shared/assets/icons/Logos';

interface SocialLinksFooterProps extends TSLProps {
  socialLinks?: {
    instagram: string;
    telegram: string;
    youtube: string;
  };
}

export const SocialLinksFooter = ({ wrapperClass, iconWrapperClass, socialLinks }: SocialLinksFooterProps) => {
  const defaultSocialLinks = {
    instagram: 'https://www.instagram.com/',
    telegram: 'https://web.telegram.org/',
    youtube: 'https://www.youtube.com/',
  };

  const links = socialLinks || defaultSocialLinks;

  const socialIconMap = {
    instagram: IconInstagram,
    telegram: IconTelegram,
    youtube: IconYoutube,
  };

  return (
    <div className={wrapperClass}>
      {Object.entries(links).map(([platform, url], index) => {
        const Icon = socialIconMap[platform as keyof typeof socialIconMap];
        return (
          <a
            key={index}
            href={url}
            target='_blank'
            rel='noreferrer'
            className={iconWrapperClass}
            onClick={() => window.scrollTo(0, 0)}
          >
            <Icon />
          </a>
        );
      })}
    </div>
  );
};
