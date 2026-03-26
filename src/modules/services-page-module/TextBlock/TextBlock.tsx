import styles from './TextBlock.module.scss';
import { useServiceCenterProf } from '@shared/hooks/useMainPageData';
import { Container, Typography } from '@shared/ui';

export const TextBlock = () => {
  const { data: profData, isLoading } = useServiceCenterProf();

  if (isLoading) {
    return <div>loading description</div>;
  }

  return (
    <section className={styles.sectionText}>
      <Container className={styles.container}>
        <div className={styles.content}>
          <Typography variant='body' weight='regular' className={styles.servicesBlockText}>
            <span
              dangerouslySetInnerHTML={{
                __html: profData?.[0]?.down_description || '',
              }}
            ></span>
          </Typography>
        </div>
      </Container>
    </section>
  );
};
