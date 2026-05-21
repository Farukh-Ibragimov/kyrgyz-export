import styles from './StaffDetailsPage.module.scss';
import { useAboutCenterStructure } from '@hooks/useAboutCenter';
import { Container } from '@shared/ui/container/view/Container';
import { BreadCrumbs } from '@shared/ui/bread-crumbs/view/BreadCrumbs';
import { Typography } from '@shared/ui';
import { StructureCard } from '@shared/ui/cards/structureCard/view/StructureCard';
import { useParams, Link } from 'react-router-dom';
import type { StructureItem, Department, StaffCard } from '../../types/api';
import { LoadingBlock } from '@modules/loading-module';

export const StaffDetailsPage = () => {
  const { data: structure, isLoading } = useAboutCenterStructure();
  const { departmentId } = useParams<{ departmentId: string }>();

  if (isLoading) {
    // return <div className={styles.loading}>Loading...</div>;
    return <LoadingBlock />
  }

  if (!structure) {
    return null;
  }

  let targetDepartment: Department | null = null;
  let targetSection: StructureItem | null = null;

  for (const section of structure.results) {
    const dept = section.departments?.find(d => d.id.toString() === departmentId);
    if (dept) {
      targetDepartment = dept;
      targetSection = section;
      break;
    }
  }

  if (!targetDepartment || !targetSection) {
    return (
      <div className={styles.error}>
        <Container>
          <Typography variant='h2'>Отдел не найден</Typography>
          <Link to='/staff'>
            <Typography variant='btn' color='primary'>
              Вернуться к списку
            </Typography>
          </Link>
        </Container>
      </div>
    );
  }

  return (
    <div className='staff-details-page'>
      <Container className={styles.container}>
        <BreadCrumbs color='black' />
        
        <div className={styles.section}>
          <div className={styles.departmentHeader}>
            <Typography variant='h6' className={styles.departmentTitle}>
              {targetDepartment.department}
            </Typography>
          </div>
          
          <div className={styles.cardsGrid}>
            {targetDepartment.cards.map((card: StaffCard) => (
              <StructureCard
                key={card.id}
                name={card.title}
                position={card.description.replace(/<[^>]*>/g, '')}
                email={card.email || ''}
                className={styles.staffCard}
              />
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
};
