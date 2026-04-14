import styles from './ImageSlider.module.scss';
import { TSliderProps } from '../types/types';
import { IconPaginationLeft, IconPaginationRight } from '@shared/assets/icons/Icons';
import { MultiContainer } from '@shared/ui/multi-container/view/MultiContainer';
import clsx from 'clsx';
import { FC, useState } from 'react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { createPortal } from 'react-dom';

export const ImageSlider: FC<TSliderProps> = ({ images }) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const arrowBase = styles.sliderArrow;

  const handleImageClick = (src: string) => {
    setSelectedImage(src);
  };

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    if (e.currentTarget.src !== '/default-slider-image.jpg') {
      e.currentTarget.src = '/default-slider-image.jpg';
    }
  };

  const handleCloseFullscreen = () => {
    setSelectedImage(null);
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      handleCloseFullscreen();
    }
  };

  return (
    <>
      <MultiContainer className={styles.box}>
        <button
          className={clsx(styles.sliderPrev, arrowBase, 'slide-prev')}
          aria-label='Previous slide'
        >
          <IconPaginationLeft width={11} height={21} />
        </button>
        <Swiper
          modules={[Navigation]}
          slidesPerView={1}
          spaceBetween={12}
          watchOverflow
          breakpoints={{
            768: {
              slidesPerView: 1,
              spaceBetween: 14,
            },
            1200: {
              slidesPerView: 2,
              spaceBetween: 20,
            },
          }}
          navigation={{
            nextEl: '.slide-next',
            prevEl: '.slide-prev',
          }}
          className={styles.uiSlider}
        >
          {images.map((src, image) => (
            <SwiperSlide key={image}>
              <div
                className={styles.uiSliderItem}
                onClick={() => handleImageClick(src)}
                style={{ cursor: 'pointer' }}
              >
                <img src={src} alt={`slide-${image}`} className={styles.sliderImage} onError={handleImageError} />
                <div className={styles.imageOverlay}>
                  <span className={styles.fullscreenIcon}>🔍</span>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        <button
          className={clsx(styles.sliderNext, arrowBase, 'slide-next')}
          aria-label='Next slide'
        >
          <IconPaginationRight width={11} height={21} />
        </button>
      </MultiContainer>

      {selectedImage &&
        createPortal(
          <div className={styles.fullscreenOverlay} onClick={handleBackdropClick}>
            <button className={styles.closeButton} onClick={handleCloseFullscreen}>
              ✕
            </button>
            <div className={styles.fullscreenContent}>
              <img src={selectedImage} alt='Selected slide' className={styles.fullscreenImage} onError={handleImageError} />
            </div>
          </div>,
          document.body,
        )}
    </>
  );
};
