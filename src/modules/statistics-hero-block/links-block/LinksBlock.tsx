import styles from './LinksBlock.module.scss';
import { FC } from 'react';
import { linksBlockLinks } from '@shared/constants/consts';
import { MultiContainer, Typography } from '@shared/ui';

export const LinksBlock: FC = () => {
  return (
    <MultiContainer className={styles.container}>
      <Typography variant='h6' color='black'>
        Дополнительные гиперссылки
      </Typography>
      <ul>
        {linksBlockLinks.map((link) => (
          <li key={link.url}>
            <a href={link.url} className={styles.link} target='_blank'>
              <Typography variant='microBody' color='primary'>
                {link.label}
              </Typography>
            </a>
          </li>
        ))}
      </ul>
    </MultiContainer>
  );
};
