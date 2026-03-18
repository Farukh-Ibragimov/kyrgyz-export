import styles from './SocialLinks.module.scss';
import { FacebookFilled, TelegramFilled, WhatsAppFilled } from '@shared/assets/icons/Logos';
import { FC } from 'react';
import { Link } from 'react-router-dom';

export const SocialLinks: FC = () => {
  return (
    <div className={styles.icons}>
      <Link target='_blank' to={'https://www.whatsapp.com/?lang=ru'}>
        <WhatsAppFilled />
      </Link>
      <Link target='_blank' to={'https://web.telegram.org/'}>
        <TelegramFilled />
      </Link>
      <Link target='_blank' to={'https://www.facebook.com/'}>
        <FacebookFilled />
      </Link>
    </div>
  );
};
