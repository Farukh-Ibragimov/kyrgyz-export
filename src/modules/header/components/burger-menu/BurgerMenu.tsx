import styles from './BurgerMenu.module.scss';
import { HeaderDropdown } from '../header-dropdown/view/HeaderDropdown';
import { IconBurgerClose, IconBurgerHeader } from '@shared/assets/icons';
import { FC, useRef, useState } from 'react';
import cn from 'classnames';
import { CustomButton, Typography } from '@shared/ui';
import { LanguageSelect } from '@modules/header';
import { Link } from 'react-router-dom';
import { headerBurgerNav, headerMenu, secondHeaderMenu } from '@shared/constants/consts';
import { AccessibilityToolbar } from '@shared/ui/accessibilityToolbar/view/AccessibilityToolbar';
import { useTranslation } from 'react-i18next';

export const BurgerMenu: FC = () => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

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
              onClick={closeMenu}
            >
              {t('header.importers')}
            </CustomButton>

            <CustomButton
              variant='secondary'
              color='blue'
              className={styles.lastBtn}
              withArrows={false}
              onClick={closeMenu}
            >
              {t('header.getConsultation')}
            </CustomButton>

            <CustomButton
              variant='primary'
              color='orange'
              className={styles.btn}
              withArrows={false}
              onClick={closeMenu}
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
              <Link key={index} to={path} className={styles.menuItem} onClick={closeMenu}>
                <div className={styles.item}>
                  <Typography variant='microBody' color='black'>
                    {t(label)}
                  </Typography>
                </div>
              </Link>
            ))}

            <HeaderDropdown
              forceClose={!isOpen}
              label={t('header.usefulMaterials')}
              items={headerMenu}
              color='black'
              onItemClick={closeMenu}
            />
            <HeaderDropdown
              forceClose={!isOpen}
              label={t('header.more')}
              items={secondHeaderMenu}
              color='black'
              onItemClick={closeMenu}
            />
          </div>

          <div className={styles.languageAndEye}>
            <div className={styles.languageSelectBurger}>
              <LanguageSelect />
            </div>

            <div onClick={(e) => e.stopPropagation()} className={styles.eye}>
              <div>
                <AccessibilityToolbar />
              </div>
              <Typography variant='body' weight='regular'>
                {t('header.accessibility')}
              </Typography>
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
};