import styles from './Header.module.scss';
import { HeaderSearch } from '../../header-search/view/HeaderSearch';
import { BurgerMenu, HeaderDropdown, LanguageSelect, SearchInput } from '@modules/header';
import { IconEye } from '@shared/assets/icons/Icons';
import { headerMenu, headerNav, secondHeaderMenu } from '@shared/constants/consts';
import { MultiContainer, Typography } from '@shared/ui';
import { CustomButton } from '@shared/ui/button/view/CustomButton';
import { Logo } from '@shared/ui/logo/view/Logo';
import { FC, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

export const Header: FC = () => {
  const secondFloorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const secondFloor = secondFloorRef.current;
    if (!secondFloor) return;

    const handleScroll = () => {
      const scrollLeft = secondFloor.scrollLeft;
      const scrollWidth = secondFloor.scrollWidth;
      const clientWidth = secondFloor.clientWidth;

      const canScrollLeft = scrollLeft > 0;
      const canScrollRight = scrollLeft < scrollWidth - clientWidth;

      secondFloor.classList.toggle('scrollable-left', canScrollLeft);
      secondFloor.classList.toggle('scrollable-right', canScrollRight);
    };

    secondFloor.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => {
      secondFloor.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header>
      <MultiContainer className={styles.header}>
        <Logo type='header' />
        <div className={styles.search}>
          <HeaderSearch />
        </div>

        <div className={styles.rightSection}>
          <div className={styles.controlSection}>
            <div className={styles.rightDesktop}>
              <IconEye />
            </div>
            <div className={styles.languageSelect}>
              <LanguageSelect />
            </div>
            <div className={styles.searchAdapt}>
              <SearchInput />
            </div>
            <div className={styles.burger}>
              <BurgerMenu />
            </div>
          </div>
          <CustomButton variant='primary' color='orange' className={styles.btn} withArrows={false}>
            <Typography variant={'body'} color={'white'} weight='regular'>
              Made in KG
            </Typography>
          </CustomButton>
        </div>
      </MultiContainer>
     <div ref={secondFloorRef} className={styles.secondFloor}>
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
            <HeaderDropdown label='Полезные материалы' items={headerMenu}  />
            <HeaderDropdown label='Ещё' items={secondHeaderMenu} />
          </div>
          <div className={styles.btns}>
            <CustomButton color='blue' className={styles.lastBtn} withArrows={false}>
              Получить консультацию
            </CustomButton>
            <CustomButton color='blue' className={styles.lastBtn} withArrows={false}>
              Импортерам
            </CustomButton>
          </div>
        </MultiContainer>
      </div>

    </header>
  );
};
