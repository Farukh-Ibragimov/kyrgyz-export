import styles from './ExportStepsPromo.module.scss';
import { CustomButton } from '@shared/ui/button/view/CustomButton';
import { FC } from 'react';
import { useNavigate } from 'react-router-dom';
import { paths } from '@shared/constants/consts';
import { Container } from '@shared/ui/container/view/Container';
import { Typography } from '@shared/ui';
import { useExportAcademySections } from '@shared/hooks/useMainPageData';

export const ExportStepsPromo: FC = () => {
  const navigate = useNavigate();
  const { data: sections, isLoading, error } = useExportAcademySections();

  const handleButtonClick = () => {
    navigate(paths.stepsToExport);
  };

  if (isLoading) {
    return <div>Loading sections...</div>;
  }

  if (error || !sections) {
    return <div>Error loading sections</div>;
  }

  const sectionData = sections[0];

  return (
    <section className={styles.exportStepsPromo}>
      <Container className={styles.container}>
        <div className={styles.content}>
          <Typography variant='h4' className={styles.title}>
            {sectionData.title}
          </Typography>
          <Typography variant='largeBody' className={styles.description}>
            <span dangerouslySetInnerHTML={{ __html: sectionData.description }} />
          </Typography>
          <CustomButton
            color='blue'
            variant='secondary'
            onClick={handleButtonClick}
            className={styles.button}
            withArrows={false}
          >
            Подробнее
          </CustomButton>
        </div>
      </Container>
    </section>
  );
};
