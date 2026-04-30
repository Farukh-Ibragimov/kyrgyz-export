import styles from './LanguageSelect.module.scss';
import { useOutsideClick } from '@hooks/useOutsideClick';
import { useLanguageSwitch } from '@hooks/useLanguageSwitch';
import { IconArrowDown } from '@shared/assets/icons/Icons';
import { languages } from '@shared/constants/consts';
import { Typography } from '@shared/ui/index';
import { type FC, useRef, useState } from 'react';

export const LanguageSelect: FC = () => {
  const { currentLanguage, changeLanguage } = useLanguageSwitch();
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const dropdownRef = useRef<HTMLDivElement>(null!);

  useOutsideClick(dropdownRef, () => setIsOpen(false));

  return (
    <div className={`${styles.languageDropdown} ${isOpen ? styles.open : ''}`} ref={dropdownRef}>
      <div className={styles.dropdownTitle} onClick={() => setIsOpen(!isOpen)}>
        <Typography
          variant='microBody'
          color='black'
          weight='regular'
          className={styles.dropdownButton}
        >
          {languages.find((lang) => lang.id === currentLanguage)?.label}
        </Typography>
        <div className={`${styles.iconWrapper} ${isOpen ? styles.rotated : ''}`}>
          <IconArrowDown />
        </div>
      </div>
      <div className={styles.dropdownMenu}>
        {languages
          .filter((lang) => lang.id !== currentLanguage)
          .map((lang) => (
            <li
              key={lang.id}
              onClick={async () => {
                await changeLanguage(lang.id);
                setIsOpen(false);
              }}
            >
              <Typography variant='microBody' color='black' weight='regular'>
                {lang.label}
              </Typography>
            </li>
          ))}
      </div>
    </div>
  );
};
