import styles from './Modal.module.scss';
import { IModal } from '../types/types';
import { createPortal } from 'react-dom';
import { useEffect, useState } from 'react';
import { IconClose } from '@shared/assets/icons/Icons';
import { CustomButton } from '@shared/ui/button/view/CustomButton';
import type { FC } from 'react';

export const Modal: FC<IModal> = ({ onClose, children, closeBtn }) => {
  const [isClosing, setIsClosing] = useState(false);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      onClose();
    }, 300);
  };

  const handleClickOutside = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      e.preventDefault();
      e.stopPropagation();
      handleClose();
    }
  };

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    document.body.style.pointerEvents = 'none';
    
    return () => {
      document.body.style.overflow = '';
      document.body.style.pointerEvents = '';
    };
  }, []);

  return createPortal(
    <div className={styles.wrapper} onClick={handleClickOutside}>
      <div className={isClosing ? styles.innerClosing : styles.inner}>
        {closeBtn && (
          <CustomButton variant='circle' className={styles.closeBtn} onClick={handleClose}>
            <IconClose />
          </CustomButton>
        )}
        <div className={styles.modalContent}>{children}</div>
      </div>
    </div>,
    document.getElementById('root')!,
  );
};
