import { useOutsideClick } from '@hooks/useOutsideClick'
import { IconArrowDown } from '@shared/assets/icons/IconArrowDown'
import { Typography } from '@shared/ui'
import { FC, useRef, useState } from 'react'
import { DropdownProps } from '../types/types'
import styles from './HeaderDropdown.module.scss'

export const HeaderDropdown: FC<DropdownProps> = ({ label, items }) => {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const toggle = () => setOpen((prev) => !prev)

  useOutsideClick(ref, () => setOpen(false))
  const handleContactClick = (e: React.MouseEvent) => {
    e.preventDefault()
    setOpen(false)
    const footerElement = document.getElementById('footer')
    if (footerElement) {
      footerElement.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    }
  }

  const handleRegularLinkClick = (e: React.MouseEvent, path: string) => {
    e.preventDefault()
    setOpen(false)
    if (path.startsWith('#')) {
      const element = document.getElementById(path.substring(1))
      if (element) {
        element.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        })
      }
    } else {
      window.location.href = path
    }
  }

  return (
    <div ref={ref} className={styles.box}>
      <button onClick={toggle} className={styles.btnn}>
        <Typography variant={'microBody'} color={'white'}>
          {label}
        </Typography>
        <div className={`${styles.iconWrapper} ${open ? styles.rotated : ''}`}>
          <IconArrowDown color="white" />
        </div>
      </button>

      <div className={`${styles.dropdown} ${open ? styles.dropdownOpen : ''}`}>
        {items.map((item) => (
          <div key={item.id} className={styles.elementBox}>
            {item.element === 'Контакты' ? (
              <a href="#footer" onClick={handleContactClick} className={styles.link}>
                <Typography variant={'microBody'} color={'black'}>
                  {item.element}
                </Typography>
              </a>
            ) : (
              <a
                href={item.path}
                onClick={(e) => handleRegularLinkClick(e, item.path)}
                className={styles.link}
              >
                <Typography variant={'microBody'} color={'black'}>
                  {item.element}
                </Typography>
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
