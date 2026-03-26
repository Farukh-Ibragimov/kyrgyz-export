import styles from './ExportAccelerator.module.scss';
import { MultiContainer, Typography } from '@shared/ui';
import { FC } from 'react';
import { exportAcceleratorTextData } from '@shared/constants/consts';

export const ExportAccelerator: FC = () => {
  return (
    <section className={styles.description}>
      <MultiContainer>
        <div className={styles.content}>
          <Typography variant='h6' weight='semiBold' color='black'>
            {exportAcceleratorTextData.exportAcceleratorTitle}
          </Typography>

          <Typography variant='body' weight='regular' className={styles.text} color='black'>
            {exportAcceleratorTextData.exportAcceleratorDesc}
          </Typography>
        </div>
      </MultiContainer>
    </section>
  );
};
