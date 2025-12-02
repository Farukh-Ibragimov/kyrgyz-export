import { FC } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules'
import clsx from 'clsx'
import 'swiper/css'
import 'swiper/css/navigation'
import { IconPaginationLeft, IconPaginationRight } from '@shared/assets/icons'
import { MultiContainer } from '@shared/ui/multi-container/view/MultiContainer'
import styles from './ImageSlider.module.scss'
import { TSliderProps } from '../types/types'

export const ImageSlider: FC<TSliderProps> = ({ images }) => {
  const arrowBase = styles.sliderArrow
  
  return (
    <MultiContainer className={styles.box}>
      <button
        className={clsx(styles.sliderPrev, arrowBase, 'slide-prev')}
      >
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
            <div className={styles.uiSliderItem}>
              <img
                src={src}
                alt={`slide-${i}`}
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      <button
        className={clsx(styles.sliderNext, arrowBase, 'slide-next')}
      >
        <IconPaginationRight
          width={11}
          height={21}
        />
      </button>
    </MultiContainer>
  )
}
