import styles from './StaffDetailsBlock.module.scss';
import { Typography } from '@shared/ui';
import { StructureCard } from '@shared/ui/cards/structureCard/view/StructureCard';
import { FC, useEffect, useMemo, useState } from 'react';
import { Pagination } from '@shared/ui/pagination/view/Pagination';
import { Container } from '@shared/ui/container/view/Container';
import { useParams } from 'react-router-dom';
import { BreadCrumbs } from '@shared/ui/bread-crumbs/view/BreadCrumbs';
import { useAboutCenterStructure } from '@hooks/useAboutCenter';
import { useAdaptiveItemsPerPage } from '@hooks/useAdaptiveItemsPerPage';
import type { StructureItem, Department, StaffCard } from '../../../types/api';

export const StaffDetailsBlock: FC = () => {
  const { departmentId } = useParams<{ departmentId: string }>();
  const { data: structure, isLoading } = useAboutCenterStructure();
  const [currentPage, setCurrentPage] = useState(1);

  const { itemsPerPage, resetKey } = useAdaptiveItemsPerPage({
    desktop: 18,
    tablet: 12,
    mobile: 10,
  });

  useEffect(() => {
    setCurrentPage(1);
  }, [resetKey]);

  const currentSection = useMemo(() => {
    if (!structure || !departmentId) return null;

    const idNum = Number(departmentId);
    if (!isNaN(idNum)) {
      return structure.results.find((item: StructureItem) => item.id === idNum);
    }

    const nameMap: Record<string, string> = {
      leadership: 'Руководство и административный отдел',
      exportDevelopment: 'Отдел по развитию экспорта',
      financialEconomic: 'Финансово-экономический отдел',
      marketingInternational: 'Отдел маркетинга и международных связей',
    };

    const targetTitle = nameMap[departmentId];
    return structure.results.find((item: StructureItem) => item.title === targetTitle);
  }, [structure, departmentId]);

  const allStaff = useMemo(() => {
    if (!currentSection) return [];
    return currentSection.departments.reduce((acc: StaffCard[], dept: Department) => {
      return [...acc, ...dept.cards];
    }, []);
  }, [currentSection]);

  const totalPages = Math.ceil(allStaff.length / itemsPerPage);

  const paginatedStaff = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return allStaff.slice(start, start + itemsPerPage);
  }, [currentPage, allStaff, itemsPerPage]);

  if (isLoading) return <div className={styles.loading}>Loading...</div>;
  if (!currentSection) return <div className={styles.error}>Section not found</div>;

  return (
    <section className={styles.staffDetailsBlock}>
      <Container className={styles.container}>
        <BreadCrumbs color='black' />
        <div className={styles.departmentGroup}>
          <Typography variant='h2' className={styles.departmentTitle}>
            {currentSection.title}
          </Typography>

          <div className={styles.cards}>
            {paginatedStaff.map((staff) => (
              <StructureCard
                key={staff.id}
                name={staff.title}
                position={staff.description.replace(/<[^>]*>/g, '')}
                email={staff.email || ''}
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