import styles from './LinksBlockAccelerator.module.scss';
import { FC } from 'react';
import { Container, Typography } from '@shared/ui';
import { useExportAcceleratorLinks } from '@hooks/useExportAccelerator';

export const LinksBlockAccelerator: FC = () => {
  const { data: links, isLoading } = useExportAcceleratorLinks();

  if (isLoading) {
    return <div>Loading links...</div>;
  }

  if (!links) {
    return null;
  }

  return (
    <Container className={styles.container}>
      <Typography variant='h6' color='black'>
        Дополнительные гиперссылки
      </Typography>
      <ul>
        {links.map((link: any) => (
          <li key={link.id}>
            <a href={link.links} target='_blank' rel='noreferrer' className={styles.link}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </Container>
  );
};
