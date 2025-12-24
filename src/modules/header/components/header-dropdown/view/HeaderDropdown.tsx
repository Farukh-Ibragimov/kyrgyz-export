import { useState, useRef, FC } from 'react'
import { Typography } from '@shared/ui'
import { IconArrowDown } from '@shared/assets/icons/IconArrowDown'
import { useOutsideClick } from '@hooks/useOutsideClick'
import { Link } from 'react-router-dom'
import { DropdownProps } from '../types/types'
import styles from './HeaderDropdown.module.scss'

export const HeaderDropdown: FC<DropdownProps> = ({ label, items }) => {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  const toggle = () => setOpen((prev) => !prev)

  useOutsideClick(ref, () => setOpen(false))

  return (
    <div
      ref={ref}
      className={styles.box}
    >
      <button
        onClick={toggle}
        className={styles.btnn}
      >
        <Typography
          variant={'microBody'}
          color={'white'}
        >
          {label}
        </Typography>
        <div className={`${styles.iconWrapper} ${open ? styles.rotated : ''}`}>
          <IconArrowDown color='white'/>
        </div>
      </button>

      <div className={`${styles.dropdown} ${open ? styles.dropdownOpen : ''}`}>
        {items.map((item) => (
          <div
            key={item.id}
            className={styles.elementBox}
          >
            <Link to={item.path}>
              <Typography
                variant={'microBody'}
                color={'black'}
              >
                {item.element}
              </Typography>
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}
