import styles from './Footer.module.scss';
import { SocialLinksFooter } from '../socialLinks/view/SocialLinksFooter';
import { ContactsFooter } from '../contacts/ContactsFooter';
import { PartnersFooter } from '../partners/PartnersFooter';
import { FooterNav } from '../nav/FooterNav';
import { IconGeeksPro } from '@shared/assets/icons/Logos';
import { footerNav, footerNavAdaptive } from '@shared/constants/consts';
import { MultiContainer, Typography } from '@shared/ui';
import { useNavigate } from 'react-router-dom';
import { Logo } from '@shared/ui/logo/view/Logo';
import { FC } from 'react';

export const Footer: FC = () => {
  const navigate = useNavigate();

  const handleLinkClick = (to: string) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    navigate(to);
  };

  return (
    <footer id='footer'>
      <MultiContainer className={styles.footer}>
        <div className={styles.upperBlock}>
          <div className={styles.logoBlock} onClick={() => handleLinkClick('/')} style={{ cursor: 'pointer' }}>
            <Logo type='footer' />
          </div>

          <SocialLinksFooter
            wrapperClass={styles.socialLinksAdaptiveMob}
            iconWrapperClass={styles.socialIconWrapperAdaptive}
          />
        </div>

        <div className={styles.container}>
          <div className={styles.contacts}>
            <ContactsFooter className='' />
            <PartnersFooter className={styles.partnersContainerAdaptive} />
            <SocialLinksFooter
              wrapperClass={styles.socialLinksAdaptive}
              iconWrapperClass={styles.socialIconWrapperAdaptive}
            />
          </div>

          <nav>
            <FooterNav
              nav={footerNav}
              columnClass={styles.column}
              linkClass={styles.navLink}
              textClass={styles.navText}
              onNavigate={handleLinkClick}
            />

            <FooterNav
              nav={footerNavAdaptive}
              columnClass={styles.columnAdaptive}
              linkClass={styles.navLinkAdaptive}
              textClass={styles.navTextAdaptive}
              onNavigate={handleLinkClick}
            />
          </nav>

          <div className={styles.contactsAdaptive}>
            <ContactsFooter className='' />
            <PartnersFooter className={styles.partnersContainerAdaptive} />
            <SocialLinksFooter
              wrapperClass={styles.socialLinksAdaptive}
              iconWrapperClass={styles.socialIconWrapperAdaptive}
            />
          </div>
        </div>

        <PartnersFooter className={styles.partnersContainer} />

        <SocialLinksFooter
          wrapperClass={styles.socialLinks}
          iconWrapperClass={styles.socialIconWrapper}
        />

        <div className={styles.bottom}>
          <Typography variant='microBody' color='white'>
            © 2024 Кыргыз Экспорт. Все права защищены.
          </Typography>
          <Typography variant='microBody' color='white'>
            Политика конфиденциальности/Пользовательское соглашение
          </Typography>
        </div>
      </MultiContainer>

      <a
        className={styles.basement}
        href='https://geeks.kg/geeks-pro'
        target='_blank'
        rel='noreferrer'
        onClick={() => window.scrollTo(0, 0)}
      >
        <Typography variant='microBody' weight='medium' color='dark'>
          Made by geekspro
        </Typography>
        <IconGeeksPro />
      </a>
    </footer>
  );
};
