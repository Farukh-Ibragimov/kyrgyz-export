import styles from './Header.module.scss';
import { HeaderDropdown } from '../../header-dropdown/view/HeaderDropdown';
import { BurgerMenu } from '../../burger-menu/BurgerMenu';
import { LanguageSelect } from '@modules/header';
import { IconEye } from '@shared/assets/icons/Icons';
import { headerMenu, headerNav, secondHeaderMenu } from '@shared/constants/consts';
import { MultiContainer, Typography } from '@shared/ui';
import { CustomButton } from '@shared/ui/button/view/CustomButton';
import { Logo } from '@shared/ui/logo/view/Logo';
import { Search } from '@shared/ui/search/view/Search';
import { FC } from 'react';
import { Link } from 'react-router-dom';
import { IconBurgerHeader } from '@shared/assets/icons';

export const Header: FC = () => {
  return (
    <header>
      <MultiContainer className={styles.header}>
        <Logo type='header' />
        <Search className={styles.search} />
        <div className={styles.rightSection}>
          <div className={styles.controlSection}>
            <div className={styles.rightDesktop}>
              <IconEye />
            </div>
            <LanguageSelect />
            <div className={styles.searchAdapt}>
              <IconBurgerHeader />
            </div>
            <div className={styles.burger}>
              <BurgerMenu />
            </div>
          </div>
          <CustomButton variant='primary' color='orange' className={styles.btn}>
            <Typography variant={'body'} color={'white'} weight='regular'>
              Made in KG
            </Typography>
          </CustomButton>
        </div>
      </MultiContainer>
      <div className={styles.secondFloor}>
        <MultiContainer className={styles.foot}>
          <div className={styles.footUp}>
            <nav>
              {headerNav.map(({ label, path }, index) => (
                <Link key={index} to={path} className={styles.menuItem}>
                  <Typography variant={'microBody'} color={'white'}>
                    {label}
                  </Typography>
                </Link>
              ))}
            </nav>
            <HeaderDropdown label='Полезные материалы' items={headerMenu} />
            <HeaderDropdown label='Ещё' items={secondHeaderMenu} />
          </div>
          <div className={styles.btns}>
            <CustomButton color='blue' className={styles.lastBtn}>
              Получить консультацию
            </CustomButton>
            <CustomButton color='blue' className={styles.lastBtn}>
              Импортерам
            </CustomButton>
          </div>
        </MultiContainer>
      </div>
    </header>
  );
};
