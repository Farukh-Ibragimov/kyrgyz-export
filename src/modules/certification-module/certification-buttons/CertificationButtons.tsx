import styles from './CertificationButtons.module.scss';
import { SocialLinks } from '@shared/ui';
import { CustomButton } from '@shared/ui/button/view/CustomButton';
import { Container } from '@shared/ui/container/view/Container';
import { useCertificationList } from '@hooks/useCertification';
import { FC } from 'react';

interface CertificationButtonsProps {
  certifications?: any[];
}

export const CertificationButtons: FC<CertificationButtonsProps> = ({ certifications: propCertifications }) => {
  const { data: hookCertifications, isLoading, error } = useCertificationList();
  
  const certifications = propCertifications || hookCertifications;

  if (isLoading && !propCertifications) {
    return <div>Loading buttons...</div>;
  }

  if (error || !certifications || certifications.length === 0) {
    return <div>Error loading buttons</div>;
  }

  const certification = certifications[0];

  const handleDownloadPDF = () => {
    if (certification.pdf) {
      window.open(certification.pdf, '_blank');
    }
  };

  return (
    <section className={styles.social}>
      <Container className={styles.container}>
        <div className={styles.buttons}>
          {certification.pdf && (
            <CustomButton
              className={styles.download}
              variant='secondary'
              withArrows={false}
              onClick={handleDownloadPDF}
            >
              Скачать PDF
            </CustomButton>
          )}
          <SocialLinks
            whatsapp={certification.whatsapp}
            telegram={certification.telegram}
            facebook={certification.facebook}
          />
        </div>
      </Container>
    </section>
  );
};
