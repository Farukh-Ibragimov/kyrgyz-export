import styles from './Leadership.module.scss';
import { PersonCard } from './components/PersonCard';
import { resolveImageUrl } from '@shared/lib/resolveAssetUrl';
import { Typography } from '@shared/ui';
import { Container } from '@shared/ui/container/view/Container';
import { useAboutCenterManagement } from '@hooks/useAboutCenter';
import type { ManagementMember } from '../../../types/api';

export const Leadership: React.FC = () => {
  const { data: management, isLoading } = useAboutCenterManagement();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!management) {
     return null;
  }

  return (
    <section className={styles.leadership}>
      <Container className={styles.container}>
        <Typography variant='h4' className={styles.title}>
          Руководство
        </Typography>

        <div className={styles.cards}>
          {management.map((person: ManagementMember) => (
            <PersonCard
              key={person.id}
              imageUrl={resolveImageUrl(person.image)}
              imageAlt={person.full_name}
              name={person.full_name}
              position={person.job_title?.replace(/<[^>]*>/g, '') || ''}
              className={styles.personCard}
            />
          ))}
        </div>
      </Container>
    </section>
  );
};
