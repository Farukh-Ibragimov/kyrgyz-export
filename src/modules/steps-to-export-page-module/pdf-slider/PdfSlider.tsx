import styles from './PdfSlider.module.scss';
import { FileData } from './types';
import { Container } from '@shared/ui/container/view/Container';
import { FC, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

import { Typography } from '@shared/ui/typography/view/Typography';
import { BriefCard } from '@shared/ui/cards/briefCard/BriefCard';
import { IconPaginationLeft, IconPaginationRight } from '@shared/assets/icons/Icons';

const data: FileData[] = [
  {
    id: 1,
    title: 'Заголовок',
    date: '07.07.2025',
    memory: '1.2 MB',
    download: '/pdf',
  },
  {
    id: 2,
    title: 'Заголовок',
    date: '07.07.2025',
    memory: '1.2 MB',
    download: '/pdf',
  },
  {
    id: 3,
    title: 'Заголовок',
    date: '07.07.2025',
    memory: '1.2 MB',
    download: '/pdf',
  },
  {
    id: 4,
    title: 'Заголовок',
    date: '07.07.2025',
    memory: '1.2 MB',
    download: '/pdf',
  },
  {
    id: 5,
    title: 'Заголовок',
    date: '07.07.2025',
    memory: '1.2 MB',
    download: '/pdf',
  },
];

export const PdfSlider: FC = () => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <section className={styles.sector}>
      <Container>
        <Typography variant='section'>Брифы</Typography>
        <div className={styles.swiperContainer}>
          <button ref={prevRef}>
            <IconPaginationLeft width={20} height={40} />
          </button>
          <Swiper
            className={styles.swiper}
            modules={[Navigation]}
            navigation={{
              prevEl: prevRef.current,
              nextEl: nextRef.current,
            }}
            slidesPerView={2}
          >
            {data.map((item) => (
              <SwiperSlide key={item.download}>
                <BriefCard
                  title={item.title}
                  date={item.date}
                  downloadId={item.download}
                  memory={item.memory}
                />
              </SwiperSlide>
            ))}
          </Swiper>
          <button ref={nextRef}>
            <IconPaginationRight width={20} height={40} />
          </button>
        </div>
      </Container>
    </section>
  );
};
