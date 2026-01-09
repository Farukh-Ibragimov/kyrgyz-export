import { IconPaginationLeft, IconPaginationRight } from '@shared/assets/icons'
import { MultiContainer } from '@shared/ui/multi-container/view/MultiContainer'
import clsx from 'clsx'
import { FC, useState } from 'react'
import 'swiper/css'
import 'swiper/css/navigation'
import { Navigation } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import { TSliderProps } from '../types/types'
import styles from './ImageSlider.module.scss'

export const ImageSlider: FC<TSliderProps> = ({ images }) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const arrowBase = styles.sliderArrow

  const handleImageClick = (src: string) => {
    setSelectedImage(src)
  }

  const handleCloseFullscreen = () => {
    setSelectedImage(null)
  }

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      handleCloseFullscreen()
    }
  }

  return (
    <>
      <MultiContainer className={styles.box}>
        <button className={clsx(styles.sliderPrev, arrowBase, 'slide-prev')}>
          <IconPaginationLeft
            width={11}
            height={21}
          />
        </button>
        <Swiper
          modules={[Navigation]}
          slidesPerView={3}
          spaceBetween={20}
          navigation={{
            nextEl: '.slide-next',
            prevEl: '.slide-prev',
          }}
          className={styles.uiSlider}
        >
          {images.map((src, i) => (
            <SwiperSlide key={i}>
              <div
                className={styles.uiSliderItem}
                onClick={() => handleImageClick(src)}
                style={{ cursor: 'pointer' }}
              >
                <img
                  src={src}
                  alt={`slide-${i}`}
                  className={styles.sliderImage}
                />
                <div className={styles.imageOverlay}>
                  <span className={styles.fullscreenIcon}>🔍</span>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        <button className={clsx(styles.sliderNext, arrowBase, 'slide-next')}>
          <IconPaginationRight
            width={11}
            height={21}
          />
        </button>
      </MultiContainer>

      {selectedImage && (
        <div
          className={styles.fullscreenOverlay}
          onClick={handleBackdropClick}
        >
          <button
            className={styles.closeButton}
            onClick={handleCloseFullscreen}
          >
            ✕
          </button>
          <div className={styles.fullscreenContent}>
            <img
              src={selectedImage}
              className={styles.fullscreenImage}
            />
          </div>
        </div>
      )}
    </>
  )
}
