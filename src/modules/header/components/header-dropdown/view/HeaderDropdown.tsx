import styles from './HeaderDropdown.module.scss';
import { DropdownProps } from '../types/types';
import { useOutsideClick } from '@hooks/useOutsideClick';
import { Typography } from '@shared/ui';
import { FC, useRef, useState } from 'react';
import { IconArrowDown } from '@shared/assets/icons/Icons';
import { Link } from 'react-router-dom';
import { createPortal } from 'react-dom';

export const HeaderDropdown: FC<DropdownProps> = ({ label, items, color = 'white' }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const toggle = () => setOpen((prev) => !prev);

  useOutsideClick(ref, () => setOpen(false));

  const handleContactClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    const footerElement = document.getElementById('footer');
    if (footerElement) {
      footerElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleRegularLinkClick = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    setOpen(false);
    if (path.startsWith('#')) {
      const element = document.getElementById(path.substring(1));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      window.location.href = path;
    }
  };

  const dropdownPosition = ref.current?.getBoundingClientRect();

  return (
    <div ref={ref} className={styles.box}>
      <button onClick={toggle} className={styles.btnn}>
        <Typography variant={'microBody'} color={color}>
          {label}
        </Typography>
        <div className={`${styles.iconWrapper} ${open ? styles.rotated : ''}`}>
          <IconArrowDown color={color} />
        </div>
      </button>

      {open &&
        dropdownPosition &&
        createPortal(
          <div
            className={`${styles.portalDropdown} ${open ? styles.portalDropdownOpen : ''}`}
            style={{
              position: 'absolute',
              top: dropdownPosition.bottom + window.scrollY,
              left: dropdownPosition.left + window.scrollX,
              minWidth: dropdownPosition.width,
            }}
          >
            {items.map((item) => (
              <div key={item.id} className={styles.elementBox}>
                {item.element === 'Контакты' ? (
                  <Link to='#footer' onClick={handleContactClick} className={styles.link}>
                    <Typography variant={'microBody'} color={'black'}>
                      {item.element}
                    </Typography>
                  </Link>
                ) : (
                  <Link
                    to={item.path}
                    onClick={(e) => handleRegularLinkClick(e, item.path)}
                    className={styles.link}
                  >
                    <Typography variant={'microBody'} color={'black'}>
                      {item.element}
                    </Typography>
                  </Link>
                )}
              </div>
            ))}
          </div>,
          document.body,
        )}
    </div>
  );
};
