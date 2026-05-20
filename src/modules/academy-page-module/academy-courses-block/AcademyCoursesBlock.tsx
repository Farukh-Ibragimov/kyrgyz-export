import styles from './AcademyCoursesBlock.module.scss';
import { AcademyModal } from './components/AcademyModal';
import { resolveImageUrl } from '@shared/lib/resolveAssetUrl';
import { AnalyticsCard } from '@shared/ui/cards/analyticsCard/view/AnalyticsCard';
import { Pagination } from '@shared/ui/pagination/view/Pagination';
import { FC, useEffect, useMemo, useState } from 'react';
import { Modal } from '@shared/ui/modal/view/Modal';
import { Container } from '@shared/ui';
import { useExportAcademy } from '@hooks/useExportAcademy';
import { useAdaptiveItemsPerPage } from '@hooks/useAdaptiveItemsPerPage';

interface AcademyCoursesBlockProps {
  filteredData?: any;
  isLoading?: boolean;
  selectedCategory?: string | null;
}

export const AcademyCoursesBlock: FC<AcademyCoursesBlockProps> = ({
  filteredData,
  isLoading: isFilteredLoading,
  selectedCategory,
}) => {
  const { data: academyData, isLoading, error } = useExportAcademy();
  const [currentPage, setCurrentPage] = useState(1);
  const [openModal, setOpenModal] = useState<boolean>(false);
  const [selectedCourse, setSelectedCourse] = useState<any | null>(null);

  const { itemsPerPage, resetKey } = useAdaptiveItemsPerPage({
    desktop: 9,
    tablet: 8,
    mobile: 6,
  });

  const dataToUse = filteredData || academyData;

  const courses = useMemo(() => {
    const baseList = dataToUse?.results || [];
    if (!selectedCategory) return baseList;
    return baseList.filter(
      (item: any) =>
        item.category === selectedCategory ||
        item.category_name === selectedCategory ||
        item.categories?.some((cat: any) => cat.name === selectedCategory),
    );
  }, [dataToUse, selectedCategory]);

  const totalPages = useMemo(() => {
    if (!courses.length) return 0;
    return Math.ceil(courses.length / itemsPerPage);
  }, [courses, itemsPerPage]);

  const paginatedCourses = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return courses.slice(start, start + itemsPerPage);
  }, [courses, currentPage, itemsPerPage]);

  const handleDetailsClick = (course: any) => {
    setSelectedCourse(course);
    setOpenModal(true);
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, filteredData, resetKey]);

  if (isLoading || isFilteredLoading) {
    return <div>Loading courses...</div>;
  }

  if (error || !courses) {
    return <div>Error loading courses</div>;
  }

  return (
    <>
      <section className={styles.academyCourses}>
        <Container className={styles.container}>
          <div className={styles.cards}>
            {paginatedCourses.map((course: any) => (
              <AnalyticsCard
                key={course.id}
                imageUrl={resolveImageUrl(course.image)}
                imageAlt={course.title}
                date={course.date}
                title={course.title}
                description={course.description?.replace(/<[^>]*>/g, '') || ''}
                onDetailsClick={() => handleDetailsClick(course)}
                className={styles.courseCard}
              />
            ))}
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
      {openModal && selectedCourse && (
        <Modal onClose={() => setOpenModal(false)}>
          <AcademyModal
            title={selectedCourse.title}
            image={resolveImageUrl(selectedCourse.image)}
            description={selectedCourse.description || ''}
            links={selectedCourse.links}
          />
        </Modal>
      )}
    </>
  );
};