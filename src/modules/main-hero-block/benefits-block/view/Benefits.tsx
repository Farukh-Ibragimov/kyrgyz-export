import styles from './Benefits.module.scss';
import { applyImageFallback, resolveImageUrl } from '@shared/lib/resolveAssetUrl';
import { Typography } from '@shared/ui';
import { CustomButton } from '@shared/ui/button/view/CustomButton';
import React, { memo } from 'react';
import { ArrowUp } from 'lucide-react';
import { useExportBenefits } from '@hooks/useMainPage';

const BenefitsContent = memo(({ benefit }: { benefit: any }) => {
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <>
      <div className={styles.images}>
        {benefit.images.map((img: any) => (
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
      <CustomButton
        color='orange'
        variant='primary'
        className={styles.scrollToTopButton}
        onClick={handleScrollToTop}
        withArrows={false}
      >
        Наверх <ArrowUp />
      </CustomButton>
    </>
  );
});

BenefitsContent.displayName = 'BenefitsContent';

export const Benefits: React.FC = () => {
  const { data: exportBenefits, isLoading, error } = useExportBenefits();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (error || !exportBenefits || exportBenefits.length === 0) {
    return <div>Error loading benefits</div>;
  }

  const benefit = exportBenefits[0];

  return (
    <section className={styles.benefits}>
      <BenefitsContent benefit={benefit} />
    </section>
  );
};
