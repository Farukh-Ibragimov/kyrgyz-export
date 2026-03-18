import styles from './AcademyCoursesBlock.module.scss';
import { coursesData } from './data/courses-data';
import { AcademyModal } from './components/AcademyModal';
import { AnalyticsCard } from '@shared/ui/cards/analyticsCard/view/AnalyticsCard';
import { Pagination } from '@shared/ui/pagination/view/Pagination';
import { FC, useEffect, useMemo, useState } from 'react';
import { Modal } from '@shared/ui/modal/view/Modal';
import { Container } from '@shared/ui';

const modal = {
  title: 'Заголовок',
  description:
    'Lorem ipsum dolor sit amet consectetur. Sit viverra maecenas sit nisi id. Neque convallis dictum nulla in euismod orci. Tristique ultrices id porta nisl quis faucibus vitae. Elit porttitor ornare cursus elit maecenas a feugiat velit. Tempor turpis morbi ut diam at lorem lacus. Orci amet eget volutpat adipiscing sit. Ante arcu faucibus lectus id tellus consequat vel dui euismod. Aliquet turpis fringilla nibh faucibus at nunc scelerisque. Sed ultrices leo sagittis ac lacus platea. Morbi massa habitasse sed venenatis convallis senectus quisque enim auctor. A ultricies dui quis rhoncus cursus. Luctus aliquam nunc bibendum pellentesque rhoncus mauris. Nulla tincidunt aliquam et augue. Nunc eget semper mauris sed adipiscing amet gravida praesent. Urna enim nibh nunc scelerisque cursus vitae. Diam habitasse donec enim sollicitudin mattis fames nunc sollicitudin rhoncus. Amet fringilla pulvinar pellentesque commodo sit ultrices quisque. Neque viverra hendrerit rhoncus ultrices nulla risus a purus sed. Amet tempus amet commodo elementum sodales rhoncus id orci purus. Ultricies aenean tellus lacinia scelerisque dui. Integer aliquet orci quisque enim nisl nascetur elementum magna. Tristique amet non eget blandit faucibus non eget. Vel interdum bibendum amet ac in pellentesque id. Congue turpis nulla elementum ut faucibus consequat pharetra ut. Integer egestas sit semper faucibus arcu laoreet porttitor tortor mollis. In eget nunc risus nunc faucibus sodales enim. Sed dui lacus gravida risus mi. Nullam facilisis ullamcorper et proin elit fermentum. Quis dolor ultrices amet auctor lobortis et non blandit nisi. Diam odio amet accumsan rhoncus nulla varius. Facilisis tortor nisl nec ultrices nulla est porttitor et magna. Ipsum semper elementum auctor vitae ligula vulputate nec. Sit eu malesuada porta in nunc. Feugiat quam urna elit donec et arcu. Tincidunt porttitor morbi sit tincidunt lorem. Sagittis neque posuere a cursus mattis. Sit ipsum eu mi odio facilisi. Bibendum augue sodales mi velit congue ornare enim eget amet. In nascetur felis quam adipiscing turpis gravida urna. Enim eu donec amet risus magna pellentesque sollicitudin libero. In arcu iaculis enim malesuada metus massa turpis. Blandit placerat in aliquam sem nullam. Ultrices aliquam non ut scelerisque faucibus vel ultricies tellus. Etiam facilisi tempus urna dapibus ornare rhoncus. Mattis massa cursus ullamcorper lorem magna mauris aliquet praesent eu. Nibh sit sapien amet eget elementum vestibulum et. Potenti proin ipsum cursus tincidunt elementum. Nisi nibh aliquam scelerisque a. Aliquam nibh justo consectetur congue lobortis tristique consequat massa.',
  image:
    'https://plus.unsplash.com/premium_photo-1661879449050-069f67e200bd?q=80&w=1122&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
};

export const AcademyCoursesBlock: FC = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [openModal, setOpenModal] = useState<boolean>(false);
  const [windowWidth, setWindowWidth] = useState(
    typeof window !== 'undefined' ? window.innerWidth : 1200,
  );
  const itemsPerPage = useMemo(() => {
    if (windowWidth <= 720) return 4;
    if (windowWidth <= 1030) return 8;
    return 9;
  }, [windowWidth]);
  const totalPages = Math.ceil(coursesData.length / itemsPerPage);
  const paginatedCourses = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return coursesData.slice(start, start + itemsPerPage);
  }, [currentPage, itemsPerPage]);
  const handleDetailsClick = () => {
    setOpenModal(true);
  };
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <>
      <section className={styles.academyCourses}>
        <Container className={styles.container}>
          <div className={styles.cards}>
            {paginatedCourses.map((course) => (
              <AnalyticsCard
                key={course.id}
                imageUrl={course.imageUrl}
                imageAlt={course.title}
                date={course.date}
                title={course.title}
                description={course.description}
                onDetailsClick={() => handleDetailsClick()}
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
      {openModal && (
        <Modal onClose={() => setOpenModal(false)}>
          <AcademyModal title={modal.title} image={modal.image} description={modal.description} />
        </Modal>
      )}
    </>
  );
};
