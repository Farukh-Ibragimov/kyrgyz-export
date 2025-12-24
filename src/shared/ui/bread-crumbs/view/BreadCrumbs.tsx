import { FC } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { IconArrowRight } from '@shared/assets/icons'
import { Typography } from '@shared/ui/typography/view/Typography'
import { namesMap } from '@shared/constants/consts'
import styles from './BreadCrumbs.module.scss'

export const BreadCrumbs: FC = () => {
  const location = useLocation()

  const pathParts = location.pathname
    .split('/')
    .filter(Boolean)

  const crumbs = pathParts.map((part, index) => {
    const path = '/' + pathParts.slice(0, index + 1).join('/')

    return {
      name: namesMap[part] ?? part,
      path
    }
  })

  return (
    <nav className={styles.breadcrumbs}>
      <ul className={styles.list}>
        <Typography
          variant='body'
          color='white'
          weight='regular'
          className={styles.item}
        >
          <Link to='/'>{namesMap['']}</Link>
        </Typography>

        {crumbs.map((crumb, index) => (
          <li
            className={styles.item}
            key={crumb.path}
          >
            <IconArrowRight
              className={styles.icon}
              color='white'
            />

            {index === crumbs.length - 1 ? (
              <Typography
                variant='body'
                color='white'
                weight='regular'
                className={styles.current}
              >{crumb.name}</Typography>
            ) : (
              <Link to={crumb.path}>{crumb.name}</Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  )
}
