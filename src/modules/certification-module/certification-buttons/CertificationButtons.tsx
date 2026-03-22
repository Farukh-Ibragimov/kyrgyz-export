import styles from './CertificationButtons.module.scss';
import { SocialLinks } from '@shared/ui';
import { CustomButton } from '@shared/ui/button/view/CustomButton';
import { Container } from '@shared/ui/container/view/Container';
import React from 'react';

export const CertificationButtons: React.FC = () => {
  return (
    <section className={styles.social}>
      <Container className={styles.container}>
        <div className={styles.buttons}>
          <CustomButton className={styles.download} variant='secondary' withArrows={false}>
            Скачать PDF
          </CustomButton>
          <SocialLinks />
        </div>
      </Container>
    </section>
  );
};
