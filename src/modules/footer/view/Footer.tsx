import { MultiContainer, Typography } from '@shared/ui'
import { FC } from 'react'
import { Logo } from '@shared/ui/logo/view/Logo'
import { Link, useNavigate } from 'react-router-dom'
import { IconGeeksPro } from '@shared/assets/icons'
import { footerInfoIcons, footerNav, socialLinks } from '@shared/constants/consts'
import styles from './Footer.module.scss'

export const Footer: FC = () => {
  // плавная навигация
  const navigate = useNavigate()

  const handleLinkClick = (to: string) => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth'
    })
    
    navigate(to)
  }
  
  return (
    <footer>
      <MultiContainer className={styles.footer}>
        <Link
          to='/'
          className={styles.logoBlock}
          onClick={() => handleLinkClick('/')}
        >
          <Logo type={'footer'} />
        </Link>
        <div className={styles.container}>
          <div className={styles.contacts}>
            <Typography
              variant={'body'}
              weight='semiBold'
              color={'white'}
              className={styles.con}
            >
              Контакты
            </Typography>
            {footerInfoIcons.map((item, index) => (
              <Typography
                key={index}
                variant='microBody'
                color='white'
                className={styles.info}
              >
                <item.Icon />
                {item.text}
              </Typography>
            ))}
          </div>
          <nav>
            {footerNav.map((group, index) => (
              <div
                key={index}
                className={styles.column}
              >
                {group.links.map((link, linkIndex) => (
                  <Link
                    key={linkIndex}
                    to={link.path}
                    className={styles.navLink}
                    onClick={() => handleLinkClick(link.path)}
                  >
                    <Typography
                      variant='microBody'
                      color='white'
                      className={styles.navText}
                    >
                      {link.label}
                    </Typography>
                  </Link>
                ))}
              </div>
            ))}
          </nav>
        </div>
        <div className={styles.partnersContainer}>
          <Typography
            variant={'body'}
            weight='semiBold'
            color={'white'}
          >
            Партнеры
          </Typography>
          {['Министерство экономики', 'Торгово-промышленная палата'].map((name, index) => (
            <Typography
              key={index}
              variant='microBody'
              color='white'
            >
              {name}
            </Typography>
          ))}
        </div>
        <div className={styles.socialLinks}>
          {socialLinks.map(({ href, Icon }, index) => (
            <a
              key={index}
              href={href}
              target='_blank'
              rel='noreferrer'
              className={styles.socialIconWrapper}
              onClick={() => window.scrollTo(0, 0)}
            >
              <Icon className={styles.icon} />
            </a>
          ))}
        </div>
        <div className={styles.bottom}>
          <Typography
            variant={'microBody'}
            color={'white'}
            weight='regular'
          >
            © 2024 Кыргыз Экспорт. Все права защищены.
          </Typography>
          <Typography
            variant={'microBody'}
            color={'white'}
            weight='regular'
          >
            Политика конфиденциальности/Пользовательское соглашение
          </Typography>
        </div>
      </MultiContainer>
      <a
        className={styles.basement}
        href='https://geeks.kg/geeks-pro'
        target='_blank'
        onClick={() => window.scrollTo(0, 0)}
      >
        <Typography
          variant='microBody'
          weight='medium'
          color='dark'
          className={styles.bottomText}
        >
          Made by geekspro
        </Typography>
        <IconGeeksPro />
      </a>
    </footer>
  )
}
