import styles from './AcademyCoursesBlock.module.scss';
import { AcademyModal } from './components/AcademyModal';
import { resolveImageUrl } from '@shared/lib/resolveAssetUrl';
import { AnalyticsCard } from '@shared/ui/cards/analyticsCard/view/AnalyticsCard';
import { Pagination } from '@shared/ui/pagination/view/Pagination';
import { FC, useEffect, useMemo, useState } from 'react';
import { Modal } from '@shared/ui/modal/view/Modal';
import { Container } from '@shared/ui';
import { useExportAcademy } from '@hooks/useExportAcademy';

interface AcademyCoursesBlockProps {
  filteredData?: any;
  isLoading?: boolean;
}

export const AcademyCoursesBlock: FC<AcademyCoursesBlockProps> = ({ filteredData, isLoading: isFilteredLoading }) => {
  const { data: academyData, isLoading, error } = useExportAcademy();
  const [currentPage, setCurrentPage] = useState(1);
  const [openModal, setOpenModal] = useState<boolean>(false);
  const [selectedCourse, setSelectedCourse] = useState<any | null>(null);
  const [windowWidth, setWindowWidth] = useState(
    typeof window !== 'undefined' ? window.innerWidth : 1200,
  );

  const dataToUse = filteredData || academyData;
  const courses = dataToUse?.results || [];

  const itemsPerPage = useMemo(() => {
    if (windowWidth <= 720) return 4;
    if (windowWidth <= 1030) return 8;
    return 9;
  }, [windowWidth]);

  const totalPages = useMemo(() => {
    if (!dataToUse) return 0;
    return Math.ceil(dataToUse.count / itemsPerPage);
  }, [dataToUse, itemsPerPage]);

  const paginatedCourses = useMemo(() => {
    if (!courses) return [];
    return courses;
  }, [courses]);

  const handleDetailsClick = (course: any) => {
    setSelectedCourse(course);
    setOpenModal(true);
  };

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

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
            {paginatedCourses.map((course) => (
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
