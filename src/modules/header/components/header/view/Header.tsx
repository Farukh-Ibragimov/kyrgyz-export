import styles from './Header.module.scss';
import { HeaderSearch } from '../../header-search/view/HeaderSearch';
import { BurgerMenu, HeaderDropdown, LanguageSelect, SearchInput } from '@modules/header';
import { headerMenu, headerNav, secondHeaderMenu } from '@shared/constants/consts';
import { Typography, SuccessModal } from '@shared/ui';
import { MultiContainer } from '@shared/ui/components';
import { CustomButton } from '@shared/ui/button/view/CustomButton';
import { Logo } from '@shared/ui/logo/view/Logo';
import { FC, useEffect, useRef, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Modal } from '@shared/ui/modal/view/Modal';
import { ContactForm } from '@shared/ui/contactForm/view/ContactForm';
import { useTranslation } from 'react-i18next';
import { useHeaderFooterContext } from '@shared/contexts/HeaderFooterContext.shared';
import { AccessibilityToolbar } from '@shared/ui/accessibilityToolbar/view/AccessibilityToolbar';
import { useHeaderFooter } from '@hooks/useHeaderFooter';

export const Header: FC = () => {
  const { t } = useTranslation();
  const { isLoading } = useHeaderFooterContext();
  const { data: headerFooter } = useHeaderFooter();
  const secondFloorRef = useRef<HTMLDivElement>(null);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);

  
  const handleCloseModal = () => {
    setIsContactModalOpen(false);
  };

  const handleContactFormSuccess = () => {
    setIsContactModalOpen(false);
    setTimeout(() => {
      setIsSuccessModalOpen(true);
    }, 300);
  };

  const handleScroll = useCallback(() => {
    const secondFloor = secondFloorRef.current;
    if (!secondFloor) return;
    const scrollLeft = secondFloor.scrollLeft;
    const scrollWidth = secondFloor.scrollWidth;
    const clientWidth = secondFloor.clientWidth;

    const canScrollLeft = scrollLeft > 0;
    const canScrollRight = scrollLeft < scrollWidth - clientWidth;

    secondFloor.classList.toggle('scrollable-left', canScrollLeft);
    secondFloor.classList.toggle('scrollable-right', canScrollRight);
  }, []);

  useEffect(() => {
    const secondFloor = secondFloorRef.current;
    if (!secondFloor) return;

    secondFloor.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => {
      secondFloor.removeEventListener('scroll', handleScroll);
    };
  }, [handleScroll]);

  if (isLoading) {
    return <div>Loading header...</div>;
  }

  return (
    <header>
      <MultiContainer className={styles.header}>
        <Logo type='header' />
        <div className={styles.search}>
          <HeaderSearch />
        </div>
        <div className={styles.rightSection}>
          <div className={styles.controlSection}>
            <div className={styles.rightDesktop}></div>
            <div className={styles.languageSelect}>
              <div className={styles.accessibilityToolbar}>
                <AccessibilityToolbar  />
              </div>
              <div className={styles.languageSelectInner}>
                <LanguageSelect />
              </div>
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
              <Link target='_blank' to={headerFooter?.[0]?.url}>
                Made in KG
              </Link>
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
                    {t(label)}
                  </Typography>
                </Link>
              ))}
            </nav>
            <HeaderDropdown label={t('header.usefulMaterials')} items={headerMenu} />
            <HeaderDropdown label={t('header.more')} items={secondHeaderMenu} />
          </div>
          <div className={styles.btns}>
            <CustomButton
              color='blue'
              onClick={() => setIsContactModalOpen(true)}
              className={styles.lastBtn}
              withArrows={false}
            >
              {t('header.getConsultation')}
            </CustomButton>
            <CustomButton
              color='blue'
              onClick={() => setIsContactModalOpen(true)}
              className={styles.lastBtn}
              withArrows={false}
            >
              {t('header.importers')}
            </CustomButton>
          </div>
        </MultiContainer>
      </div>
      {isContactModalOpen && (
        <Modal onClose={handleCloseModal}>
          <ContactForm onSuccess={handleContactFormSuccess} />
        </Modal>
      )}
      <SuccessModal
        isOpen={isSuccessModalOpen}
        onClose={() => setIsSuccessModalOpen(false)}
      />
    </header>
  );
};

