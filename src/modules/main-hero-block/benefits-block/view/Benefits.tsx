import styles from './Benefits.module.scss';
import { Typography } from '@shared/ui';
import { CustomButton } from '@shared/ui/button/view/CustomButton';
import React from 'react';
import { ArrowUp } from 'lucide-react';
import { useExportBenefits } from '@hooks/useMainPage';

export const Benefits: React.FC = () => {
  const { data: exportBenefits, isLoading, error } = useExportBenefits();

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (error || !exportBenefits || exportBenefits.length === 0) {
    return <div>Error loading benefits</div>;
  }

  const benefit = exportBenefits[0];

  return (
    <section className={styles.benefits}>
      <div className={styles.images}>
        {benefit.images.map((img) => (
          <img
            key={img.id}
            src={img.image}
            alt='Экспорт преимущество'
            className={styles[`image${img.order}`]}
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
    </section>
  );
};
