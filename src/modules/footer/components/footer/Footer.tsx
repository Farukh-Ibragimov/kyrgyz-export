import styles from './Footer.module.scss';
import { SocialLinksFooter } from '../socialLinks/view/SocialLinksFooter';
import { ContactsFooter } from '../contacts/ContactsFooter';
import { PartnersFooter } from '../partners/PartnersFooter';
import { FooterNav } from '../nav/FooterNav';
import { IconGeeksPro } from '@shared/assets/icons/Logos';
import { footerNav, footerNavAdaptive } from '@shared/constants/consts';
import { Typography } from '@shared/ui';
import { MultiContainer } from '@shared/ui/components';
import { useNavigate } from 'react-router-dom';
import { Logo } from '@shared/ui/logo/view/Logo';
import { FC } from 'react';
import { useHeaderFooterContext } from '@shared/contexts/HeaderFooterContext.shared';
import { useTranslation } from 'react-i18next';

export const Footer: FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { data: headerFooterData } = useHeaderFooterContext();

  const handleLinkClick = (to: string) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    navigate(to);
  };

  return (
    <footer id='footer'>
      <MultiContainer className={styles.footer}>
        <div className={styles.upperBlock}>
          <div
            className={styles.logoBlock}
            onClick={() => handleLinkClick('/')}
            style={{ cursor: 'pointer' }}
          >
            <Logo type='footer' />
          </div>

          {headerFooterData && (
            <SocialLinksFooter
              wrapperClass={styles.socialLinksAdaptiveMob}
              iconWrapperClass={styles.socialIconWrapperAdaptive}
              socialLinks={{
                instagram: headerFooterData.instagram,
                telegram: headerFooterData.telegram,
                youtube: headerFooterData.youtube,
              }}
            />
          )}
        </div>

        <div className={styles.container}>
          <div className={styles.contacts}>
            {headerFooterData && (
              <ContactsFooter
                className=''
                contactInfo={{
                  phone: headerFooterData.phone,
                  email: headerFooterData.email,
                  address: headerFooterData.address,
                  addressUrl: headerFooterData.address_url,
                }}
              />
            )}
            {headerFooterData && (
              <PartnersFooter
                className={styles.partnersContainerAdaptive}
                partnersText={headerFooterData.partners_text}
              />
            )}
            {headerFooterData && (
              <SocialLinksFooter
                wrapperClass={styles.socialLinksAdaptive}
                iconWrapperClass={styles.socialIconWrapperAdaptive}
                socialLinks={{
                  instagram: headerFooterData.instagram,
                  telegram: headerFooterData.telegram,
                  youtube: headerFooterData.youtube,
                }}
              />
            )}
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
            {headerFooterData && (
              <ContactsFooter
                className=''
                contactInfo={{
                  phone: headerFooterData.phone,
                  email: headerFooterData.email,
                  address: headerFooterData.address,
                  addressUrl: headerFooterData.address_url,
                }}
              />
            )}
            {headerFooterData && (
              <PartnersFooter
                className={styles.partnersContainerAdaptive}
                partnersText={headerFooterData.partners_text}
              />
            )}
            {headerFooterData && (
              <SocialLinksFooter
                wrapperClass={styles.socialLinksAdaptive}
                iconWrapperClass={styles.socialIconWrapperAdaptive}
                socialLinks={{
                  instagram: headerFooterData.instagram,
                  telegram: headerFooterData.telegram,
                  youtube: headerFooterData.youtube,
                }}
              />
            )}
          </div>
        </div>

        {headerFooterData && (
          <PartnersFooter
            className={styles.partnersContainer}
            partnersText={headerFooterData.partners_text}
          />
        )}

        {headerFooterData && (
          <SocialLinksFooter
            wrapperClass={styles.socialLinks}
            iconWrapperClass={styles.socialIconWrapper}
            socialLinks={{
              instagram: headerFooterData.instagram,
              telegram: headerFooterData.telegram,
              youtube: headerFooterData.youtube,
            }}
          />
        )}

        <div className={styles.bottom}>
          <Typography variant='microBody' color='white'>
            © 2024 {t('footer.copyright', 'Кыргыз Экспорт. Все права защищены.')}
          </Typography>
          <Typography variant='microBody' color='white'>
            {t('footer.privacyPolicy', 'Политика конфиденциальности/Пользовательское соглашение')}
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
