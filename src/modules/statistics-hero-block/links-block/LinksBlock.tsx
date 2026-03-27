import styles from './LinksBlock.module.scss';
import { FC } from 'react';
import { MultiContainer, Typography } from '@shared/ui';

interface LinksBlockProps {
  links: Array<{ id: number; label: string; links: string }>;
}

export const LinksBlock: FC<LinksBlockProps> = ({ links }) => {
  return (
    <MultiContainer className={styles.container}>
      <Typography variant='h6' color='black'>
        Дополнительные гиперссылки
      </Typography>
      <ul>
        {links.map((link) => (
          <li key={link.id}>
            <a href={link.links} className={styles.link} target='_blank' rel='noreferrer'>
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
