import styles from './BurgerMenu.module.scss';
import { HeaderDropdown } from '../header-dropdown/view/HeaderDropdown';
import { IconBurgerClose, IconBurgerHeader } from '@shared/assets/icons';
import { FC, useRef, useState } from 'react';
import cn from 'classnames';
import { CustomButton, Typography } from '@shared/ui';
import { LanguageSelect } from '@modules/header';
import { Link } from 'react-router-dom';
import { headerBurgerNav, headerMenu, secondHeaderMenu } from '@shared/constants/consts';
import { IconEye } from '@shared/assets/icons/Icons';
import { useOutsideClick } from '@hooks/useOutsideClick';

export const BurgerMenu: FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const menuRef = useRef<HTMLDivElement | null>(null);

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  useOutsideClick(
    menuRef,
    () => {
      if (isOpen) closeMenu();
    },
    '[data-dropdown="true"]',
  );

  return (
    <div className={styles.burgerWrapper}>
      <button className={styles.burgerButton} onClick={toggleMenu}>
        <IconBurgerHeader />
      </button>

      <div
        ref={menuRef}
        className={cn(styles.burgerMenu, {
          [styles.open]: isOpen,
        })}
      >
        <div className={styles.headBox}>
          <div className={styles.headBlock}>
            <button className={styles.closeButton} onClick={closeMenu}>
              <IconBurgerClose />
            </button>
          </div>

          <div className={styles.btns}>
            <CustomButton
              variant='secondary'
              color='blue'
              className={styles.lastBtn}
              withArrows={false}
            >
              Импортерам
            </CustomButton>
            <CustomButton
              variant='secondary'
              color='blue'
              className={styles.lastBtn}
              withArrows={false}
            >
              Получить консультацию
            </CustomButton>
            <CustomButton
              variant='primary'
              color='orange'
              className={styles.btn}
              withArrows={false}
            >
              <Typography variant='body' color='white' weight='regular'>
                Made in KG
              </Typography>
            </CustomButton>
          </div>
        </div>

        <nav className={styles.burgerFoot}>
          <div className={styles.navMenu}>
            {headerBurgerNav.map(({ label, path }, index) => (
              <Link key={index} to={path} className={styles.menuItem}>
                <div className={styles.item}>
                  <Typography variant='microBody' color='black'>
                    {label}
                  </Typography>
                </div>
              </Link>
            ))}

            <HeaderDropdown
              forceClose={!isOpen}
              label='Полезные материалы'
              items={headerMenu}
              color='black'
            />
            <HeaderDropdown
              forceClose={!isOpen}
              label='Ещё'
              items={secondHeaderMenu}
              color='black'
            />
          </div>

          <div className={styles.languageAndEye}>
            <div
              style={
                window.matchMedia('(max-width: 768px)').matches
                  ? { display: 'block' }
                  : { display: 'block' }
              }
              className={styles.languageSelectBurger}
            >
              <LanguageSelect />
            </div>
            <div className={styles.eye}>
              <IconEye />
              <Typography variant='body' weight='regular'>
                Версия для слабо видящих
              </Typography>
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
};
