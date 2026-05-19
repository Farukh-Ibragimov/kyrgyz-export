import styles from './HeaderDropdown.module.scss';
import { DropdownProps } from '../types/types';
import { useOutsideClick } from '@hooks/useOutsideClick';
import { Typography } from '@shared/ui';
import { FC, useRef, useState, useEffect } from 'react';
import { IconArrowDown } from '@shared/assets/icons/Icons';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom';
import { createPortal } from 'react-dom';

interface ExtendedDropdownProps extends DropdownProps {
  onItemClick?: () => void;
}

export const HeaderDropdown: FC<ExtendedDropdownProps> = ({
  label,
  items,
  forceClose,
  color = 'white',
  onItemClick,
}) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState<DOMRect | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (forceClose) setOpen(false);
  }, [forceClose]);

  const toggle = () => {
    if (!open && ref.current) {
      setPosition(ref.current.getBoundingClientRect());
    }
    setOpen((prev) => !prev);
  };

  useOutsideClick([ref, dropdownRef], () => setOpen(false));

  const handleContactClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    if (onItemClick) onItemClick();
    const footerElement = document.getElementById('footer');
    if (footerElement) {
      footerElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleRegularLinkClick = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    setOpen(false);
    if (onItemClick) onItemClick();

    if (path.startsWith('#')) {
      const element = document.getElementById(path.substring(1));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return;
    }

    if (path.startsWith('http://') || path.startsWith('https://')) {
      window.location.href = path;
      return;
    }

    navigate(path);
  };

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
        position &&
        createPortal(
          <div
            ref={dropdownRef}
            data-dropdown='true'
            className={`${styles.dropdown} ${open ? styles.dropdownOpen : ''}`}
            style={{
              position: 'absolute',
              top: position.bottom + window.scrollY,
              left: position.left + window.scrollX,
              minWidth: position.width,
            }}
          >
            {items.map((item) => (
              <div key={item.id} className={styles.elementBox}>
                {item.element === 'header.contacts' ? (
                  <Link to='#footer' onClick={handleContactClick} className={styles.link}>
                    <Typography variant={'microBody'} color={'black'}>
                      {t(item.element)}
                    </Typography>
                  </Link>
                ) : (
                  <Link
                    to={item.path}
                    onClick={(e) => handleRegularLinkClick(e, item.path)}
                    className={styles.link}
                  >
                    <Typography variant={'microBody'} color={'black'}>
                      {t(item.element)}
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