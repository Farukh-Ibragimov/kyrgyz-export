import { TSLProps } from '../types/types';
import { socialLinks } from '@shared/constants/consts';

export const SocialLinksFooter = ({ wrapperClass, iconWrapperClass }: TSLProps) => (
  <div className={wrapperClass}>
    {socialLinks.map(({ href, Icon }, index) => (
      <a
        key={index}
        href={href}
        target='_blank'
        rel='noreferrer'
        className={iconWrapperClass}
        onClick={() => window.scrollTo(0, 0)}
      >
        <Icon />
        {/* className={styles.icon} */}
      </a>
    ))}
  </div>
);
