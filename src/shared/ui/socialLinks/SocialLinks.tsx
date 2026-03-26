import styles from './SocialLinks.module.scss';
import { FacebookFilled, TelegramFilled, WhatsAppFilled } from '@shared/assets/icons/Logos';
import { FC } from 'react';
import { Link } from 'react-router-dom';

interface SocialLinksProps {
  whatsapp?: string;
  telegram?: string | null;
  facebook?: string | null;
}

export const SocialLinks: FC<SocialLinksProps> = ({ 
  whatsapp = 'https://www.whatsapp.com/?lang=ru',
  telegram = 'https://web.telegram.org/',
  facebook = 'https://www.facebook.com/'
}) => {
  return (
    <div className={styles.icons}>
      {whatsapp && (
        <Link target='_blank' to={whatsapp}>
          <WhatsAppFilled />
        </Link>
      )}
      {telegram && (
        <Link target='_blank' to={telegram}>
          <TelegramFilled />
        </Link>
      )}
      {facebook && (
        <Link target='_blank' to={facebook}>
          <FacebookFilled />
        </Link>
      )}
    </div>
  );
};
