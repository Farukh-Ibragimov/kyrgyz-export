import styles from './LanguageSelect.module.scss';
import { useOutsideClick } from '@hooks/useOutsideClick';
import { IconArrowDown } from '@shared/assets/icons/Icons';
import { languages } from '@shared/constants/consts';
import { Typography, AccessibilityToolbar } from '@shared/ui/index';
import { type FC, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

export const LanguageSelect: FC = () => {
  const { i18n } = useTranslation();
  const [selectedLang, setSelectedLang] = useState(i18n.language);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const dropdownRef = useRef<HTMLDivElement>(null!);

  const changeLanguage = async (language: string) => {
    await i18n.changeLanguage(language);
    setSelectedLang(language);
  };

  useOutsideClick(dropdownRef, () => setIsOpen(false));

  return (
    <div className={`${styles.languageDropdown} ${isOpen ? styles.open : ''}`} ref={dropdownRef}>
      <AccessibilityToolbar />
      <div className={styles.dropdownTitle} onClick={() => setIsOpen(!isOpen)}>
        <Typography
          variant='microBody'
          color='black'
          weight='regular'
          className={styles.dropdownButton}
        >
          {languages.find((lang) => lang.id === selectedLang)?.label}
        </Typography>
        <div className={`${styles.iconWrapper} ${isOpen ? styles.rotated : ''}`}>
          <IconArrowDown />
        </div>
      </div>
      <div className={styles.dropdownMenu}>
        {languages
          .filter((lang) => lang.id !== selectedLang)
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
