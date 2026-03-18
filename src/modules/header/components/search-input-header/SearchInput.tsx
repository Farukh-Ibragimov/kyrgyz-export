import styles from './SearchInput.module.scss';
import { HeaderSearch } from '../header-search/view/HeaderSearch';
import { IconBurgerClose, IconSearchGlass } from '@shared/assets/icons';
import { FC, useRef, useState } from 'react';
import cn from 'classnames';
import { useOutsideClick } from '@hooks/useOutsideClick';

export const SearchInput: FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const menuRef = useRef<HTMLDivElement | null>(null);

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  useOutsideClick(menuRef, () => {
    if (isOpen) {
      closeMenu();
    }
  });

  return (
    <div>
      <div className={styles.burgerWrapper}>
        <button className={styles.burgerButton} onClick={toggleMenu}>
          <IconSearchGlass />
        </button>
        <div
          ref={menuRef}
          className={cn(styles.burgerMenu, {
            [styles.open]: isOpen,
          })}
        >
          <div className={styles.headBox}>
            <div className={styles.headBlock}>
              <HeaderSearch />
              <button className={styles.closeButton} onClick={closeMenu}>
                <IconBurgerClose />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
