import styles from './StaffDetailsBlock.module.scss';
import { leadershipData } from '../data/staff-details-data';
import { Typography } from '@shared/ui';
import { StructureCard } from '@shared/ui/cards/structureCard/view/StructureCard';
import { FC, useMemo, useState } from 'react';
import { Pagination } from '@shared/ui/pagination/view/Pagination';
import { Container } from '@shared/ui/container/view/Container';
import { useParams } from 'react-router-dom';
import { BreadCrumbs } from '@shared/ui/bread-crumbs/view/BreadCrumbs';

interface StaffDetailsBlockProps {
  department?: string;
}

export const StaffDetailsBlock: FC<StaffDetailsBlockProps> = () => {
  const { departmentId } = useParams<{ departmentId: string }>();
  // console.log(departmentId);

  const getTitle = () => {
    switch (departmentId) {
      case 'leadership':
        return 'Руководство и административный отдел';
        break;
      case 'exportDevelopment':
        return ' Отдел по развитию экспорта';
        break;
      case 'financialEconomic':
        return 'Финансово-экономический отдел';
        break;
      case 'marketingInternational':
        return 'Отдел маркетинга и международных связей';
        break;
    }
  };
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 18;

  const totalPages = Math.ceil(leadershipData.length / itemsPerPage);

  const paginatedStaff = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return leadershipData.slice(start, start + itemsPerPage);
  }, [currentPage, leadershipData]);

  return (
    <section className={styles.staffDetailsBlock}>
      <Container className={styles.container}>
        <BreadCrumbs color='black' />
        <div className={styles.departmentGroup}>
          <Typography variant='h2' className={styles.departmentTitle}>
            {getTitle()}
          </Typography>

          <div className={styles.cards}>
            {paginatedStaff.map((staff) => (
              <StructureCard
                key={staff.id}
                name={staff.name}
                position={staff.position}
                email={staff.email}
                className={styles.staffCard}
              />
            ))}
          </div>
        </div>

        {totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={(val) => setCurrentPage(val)}
          />
        )}
      </Container>
    </section>
  );
};
