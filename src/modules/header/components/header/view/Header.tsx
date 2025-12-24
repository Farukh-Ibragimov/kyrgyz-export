import { FC } from 'react'
import { MultiContainer, Typography } from '@shared/ui'
import { Logo } from '@shared/ui/logo/view/Logo'
import { Search } from '@shared/ui/search/view/Search'
import { IconEye } from '@shared/assets/icons'
import { headerMenu, headerNav, secondHeaderMenu } from '@shared/constants/consts'
import { LanguageSelect } from '@modules/header'
import { Link } from 'react-router-dom'
import { CustomButton } from '@shared/ui/button/view/CustomButton'
import styles from './Header.module.scss'
import { HeaderDropdown } from '../../header-dropdown/view/HeaderDropdown'

export const Header: FC = () => {
  return (
    <header>
      <MultiContainer className={styles.header}>
        <Logo type='header'/>
        <Search className={styles.search}/>
        <div className={styles.rightSection}>
          <div className={styles.controlSection}>
            <IconEye/>
            <LanguageSelect/>
          </div>
          <CustomButton
            variant='primary'
            color='orange'
            className={styles.btn}
          >
            <Typography
              variant={'body'}
              color={'white'}
              weight='regular'
            >
              Made in KG
            </Typography>
          </CustomButton>
        </div>
      </MultiContainer>
      <div className={styles.secondFloor}>
        <MultiContainer className={styles.foot}>
          <nav>
            {headerNav.map(({label, path}, index) => (
              <Link
                key={index}
                to={path}
                className={styles.menuItem}
              >
                <Typography
                  variant={'microBody'}
                  color={'white'}
                >
                  {label}
                </Typography>
              </Link>
            ))}
          </nav>
          <HeaderDropdown
            label='Полезные материалы'
            items={headerMenu}
          />
          <HeaderDropdown
            label='Ещё'
            items={secondHeaderMenu}
          />
          <div className={styles.btns}>
            <CustomButton
              color='blue'
              className={styles.lastBtn}
            >
              Получить консультацию
            </CustomButton>
            <CustomButton
              color='blue'
              className={styles.lastBtn}
            >
              Импортерам
            </CustomButton>
          </div>
        </MultiContainer>
      </div>
    </header>
  )
}