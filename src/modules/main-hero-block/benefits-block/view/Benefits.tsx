import styles from './Benefits.module.scss';
import { applyImageFallback, resolveImageUrl } from '@shared/lib/resolveAssetUrl';
import { Typography } from '@shared/ui';
import React, { memo } from 'react';
import { useExportBenefits } from '@hooks/useMainPage';
import type { ExportBenefit } from '../../../../types/api';

const BenefitsContent = memo(({ benefit }: { benefit: ExportBenefit }) => {


  return (
    <>
      <div className={styles.images}>
        {benefit.images.map((img: { id: number; image: string; order?: number }) => (
          <img
            key={img.id}
            src={resolveImageUrl(img.image)}
            alt='Экспорт преимущество'
            className={styles[`image${img.order}`]}
            onError={applyImageFallback}
          />
        ))}
      </div>

      <div className={styles.content}>
        <Typography variant='h5' className={styles.title}>
          {benefit.title}
        </Typography>
        <Typography variant='body' weight='regular' className={styles.description}>
          <span dangerouslySetInnerHTML={{ __html: benefit.description }} />
        </Typography>
      </div>

    </>
  );
});

BenefitsContent.displayName = 'BenefitsContent';

export const Benefits: React.FC = () => {
  const { data: exportBenefits, isLoading, error } = useExportBenefits();

  if (isLoading) {
    return null;
  }

  if (error || !exportBenefits || exportBenefits.length === 0) {
    return null;
  }

  const benefit = exportBenefits[0];

  return (
    <section className={styles.benefits}>
      <BenefitsContent benefit={benefit} />
    </section>
  );
};
