import styles from './AcademyCoursesBlock.module.scss';
import { coursesData } from './data/courses-data';
import { AnalyticsCard } from '@shared/ui/cards/analyticsCard/view/AnalyticsCard';
import { Pagination } from '@shared/ui/pagination/view/Pagination';
import { FC, useMemo, useState } from 'react';

export const AcademyCoursesBlock: FC = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;
  const totalPages = Math.ceil(coursesData.length / itemsPerPage);

  const paginatedCourses = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return coursesData.slice(start, start + itemsPerPage);
  }, [currentPage]);

  const handleDetailsClick = (id: number) => {
    console.log('Подробнее о курсе:', id);
    // Здесь можно добавить переход на детальную страницу
  };

  return (
    <section className={styles.academyCourses}>
      <div className={styles.container}>
        <div className={styles.cards}>
          {paginatedCourses.map((course) => (
            <AnalyticsCard
              key={course.id}
              imageUrl={course.imageUrl}
              imageAlt={course.title}
              date={course.date}
              title={course.title}
              description={course.description}
              onDetailsClick={() => handleDetailsClick(course.id)}
              className={styles.courseCard}
            />
          ))}
        </div>
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={(val) => setCurrentPage(val)}
        />
      </div>
    </section>
  );
};
