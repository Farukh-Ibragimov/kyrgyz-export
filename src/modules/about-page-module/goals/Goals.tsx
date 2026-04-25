import styles from './Goals.module.scss';
import { applyImageFallback, resolveImageUrl } from '@shared/lib/resolveAssetUrl';
import { Typography } from '@shared/ui';
import { Container } from '@shared/ui/container/view/Container';
import { useAboutCenterSections } from '@hooks/useAboutCenter';

export const Goals: React.FC = () => {
  const { data: sections, isLoading } = useAboutCenterSections();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  const goalsSection = sections?.find(section => section.title === 'Цели центра');
  
  const goalsList = goalsSection?.description
    ?.replace(/<[^>]*>/g, '')
    ?.split('\n')
    ?.filter(line => line.trim())
    ?.map(line => line.trim()) || [];

  return (
    <section className={styles.goals}>
      <Container className={styles.container}>
        <div className={styles.leftBlock}>
          <Typography variant='h4' className={styles.title}>
            {goalsSection?.title || 'Цели центра'}
          </Typography>
          <ul className={styles.list}>
            {goalsList.map((goal, index) => (
              <li key={index} className={styles.listItem}>
                <Typography variant='largeBody' weight='regular'>
                  {goal}
                </Typography>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.rightBlock}>
          {goalsSection?.image && (
            <img
              src={resolveImageUrl(goalsSection.image)}
              alt={goalsSection.title}
              className={styles.image}
              onError={applyImageFallback}
            />
          )}
        </div>
      </Container>
    </section>
  );
};
