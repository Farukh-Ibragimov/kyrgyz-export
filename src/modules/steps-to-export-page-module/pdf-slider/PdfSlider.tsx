import styles from './PdfSlider.module.scss';
import { FileData } from './types';
import { Container } from '@shared/ui/container/view/Container';
import { FC, useRef, useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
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
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  useEffect(() => {
    const checkScreenSize = () => {
      const width = window.innerWidth;
      setIsMobile(width <= 720);
      setIsTablet(width <= 1030 && width > 720);
    };
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  return (
    <section className={styles.sector}>
      <Container>
        <Typography variant='section'>Брифы</Typography>
        <div className={styles.swiperContainer}>
          {!isMobile && !isTablet && (
            <button ref={prevRef}>
              <IconPaginationLeft width={20} height={40} />
            </button>
          )}
          <Swiper
            className={styles.swiper}
            modules={[Navigation]}
            navigation={
              !isMobile && !isTablet
                ? {
                    prevEl: prevRef.current,
                    nextEl: nextRef.current,
                  }
                : false
            }
            slidesPerView='auto'
            spaceBetween={isMobile ? 12 : isTablet ? 14 : 10}
          >
            {data.map((item) => (
              <SwiperSlide
                key={item.download}
                className={styles.slide}
                style={{
                  width: isMobile ? '330px' : isTablet ? '660px' : '570px',
                }}
              >
                <BriefCard
                  title={item.title}
                  date={item.date}
                  downloadId={item.download}
                  memory={item.memory}
                />
              </SwiperSlide>
            ))}
          </Swiper>
          {!isMobile && !isTablet && (
            <button ref={nextRef}>
              <IconPaginationRight width={20} height={40} />
            </button>
          )}
        </div>
      </Container>
    </section>
  );
};
