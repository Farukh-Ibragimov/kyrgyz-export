import styles from './LinksBlockAccelerator.module.scss';
import { FC } from 'react';
import { linksBlockLinksAccelerator } from '@shared/constants/consts';
import { Container, Typography } from '@shared/ui';
import { Link } from 'react-router-dom';

export const LinksBlockAccelerator: FC = () => {
  return (
    <Container className={styles.container}>
      <Typography variant='h6' color='black'>
        Дополнительные гиперссылки
      </Typography>
      <ul>
        {linksBlockLinksAccelerator.map((link) => (
          <li key={link.url}>
            <Link to={link.url} target='_blank' className={styles.link}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </Container>
  );
};
