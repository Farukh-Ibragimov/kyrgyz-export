import styles from './CertificationButtons.module.scss';
import { FacebookFilled, TelegramFilled, WhatsAppFilled } from '@shared/assets/icons/Logos';
import { CustomButton } from '@shared/ui/button/view/CustomButton';
import React from 'react';

export const CertificationButtons: React.FC = () => {
  return (
    <section className={styles.social}>
      <div className={styles.container}>
        <div className={styles.buttons}>
          <CustomButton className={styles.download} variant='secondary'>
            Скачать
          </CustomButton>
          <div className={styles.icons}>
            <WhatsAppFilled />
            <TelegramFilled />
            <FacebookFilled />
          </div>
        </div>
      </div>
    </section>
  );
};
