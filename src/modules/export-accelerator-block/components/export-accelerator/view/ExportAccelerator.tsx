import styles from './ExportAccelerator.module.scss';
import { Container, Typography } from '@shared/ui';
import { FC } from 'react';
import { exportAcceleratorTextData } from '@shared/constants/consts';

export const ExportAccelerator: FC = () => {
  return (
    <section className={styles.description}>
      <Container>
        <div className={styles.content}>
          <Typography variant='h6' weight='semiBold' color='black'>
            {exportAcceleratorTextData.exportAcceleratorTitle}
          </Typography>

          <Typography variant='body' weight='regular' className={styles.text} color='black'>
            {exportAcceleratorTextData.exportAcceleratorDesc}
          </Typography>
        </div>
      </Container>
    </section>
  );
};
