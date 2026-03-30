import styles from './BreadCrumbs.module.scss';
import { IconArrowRight } from '@shared/assets/icons/Icons';
import { namesMap } from '@shared/constants/consts';
import { Typography } from '@shared/ui/typography/view/Typography';
import { FC } from 'react';
import { Link, useLocation } from 'react-router-dom';

export const BreadCrumbs: FC<{ paths?: string[]; color?: 'white' | 'black' }> = ({
  paths,
  color = 'white',
}) => {
  const location = useLocation();

  const pathParts = paths ? paths : location.pathname.split('/').filter(Boolean);

  const crumbs = pathParts.map((part, index) => {
    const path = '/' + pathParts.slice(0, index + 1).join('/');

    return {
      name: namesMap[part] ?? part,
      path,
    };
  });

  return (
    <nav className={styles.breadcrumbs}>
      <ul className={styles.list}>
        <Typography variant='body' color={color} weight='regular' className={styles.item}>
          <Link to='/'>{namesMap['']}</Link>
        </Typography>

        {crumbs.map((crumb, index) => (
          <li className={styles.item} key={crumb.path}>
            <IconArrowRight className={styles.icon} color={color} />

            {index === crumbs.length - 1 ? (
              <Typography variant='body' color={color} weight='regular' className={styles.current}>
                {crumb.name}
              </Typography>
            ) : (
              <Link to={crumb.path}>
                <Typography
                  variant='body'
                  color={color}
                  weight='regular'
                  className={styles.current}
                >
                  {crumb.name}
                </Typography>
              </Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
};
