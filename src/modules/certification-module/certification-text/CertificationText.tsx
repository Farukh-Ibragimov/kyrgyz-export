import styles from './CertificationText.module.scss';
import { Typography } from '@shared/ui';
import { Container } from '@shared/ui/container/view/Container';
import { useCertificationList } from '@shared/hooks/useMainPageData';
import { FC } from 'react';

export const CertificationText: FC = () => {
  const { data: certifications, isLoading, error } = useCertificationList();

  if (isLoading) {
    return <div>Loading certification text...</div>;
  }

  if (error || !certifications || certifications.length === 0) {
    return <div>Error loading certification text</div>;
  }

  const certification = certifications[0];

  return (
    <section className={styles.professionalServices}>
      <Container className={styles.container}>
        <div className={styles.content}>
          <Typography variant='h6' className={styles.title}>
            {certification.title}
          </Typography>
          <div className={styles.description}>
            <Typography variant='body' weight='regular' className={styles.paragraph}>
              <span dangerouslySetInnerHTML={{ __html: certification.description }} />
            </Typography>
          </div>
        </div>
      </Container>
    </section>
  );
};
