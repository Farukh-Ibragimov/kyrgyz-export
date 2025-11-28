import { MultiContainer, Typography } from '@shared/ui'
import { FC } from 'react'
import { BreadCrumbs } from '@shared/ui/bread-crumbs/view/BreadCrumbs'
import styles from './HeroBlock.module.scss'

export const HeroBlock: FC = () => {
  return(
    <section>
      <div className={styles.container}>
        <img
          src='https://economist.kg/content/images/2025/11/shutterstock_160448204_1-1.jpg'
          alt='Kyrgiz export heroblock image'
        />
        <MultiContainer className={styles.box}> 
          <BreadCrumbs/>
          <div className={styles.head}>
            <Typography
              variant={'h1'}
              color={'white'}
            >
              Список выставок и торговых миссий
            </Typography>
            <Typography
              variant={'body'}
              color={'white'}
            >
              Фильтруйте мероприятия по стране, сектору и месяцу, чтобы узнать о выставках и торговых миссиях.
            </Typography>
          </div>
        </MultiContainer>
      </div>
    </section>
  )
}
