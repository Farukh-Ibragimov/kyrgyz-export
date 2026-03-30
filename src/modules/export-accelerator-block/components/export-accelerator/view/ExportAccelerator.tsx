import styles from './ExportAccelerator.module.scss';
import { Container, Typography } from '@shared/ui';
import { FC } from 'react';
import { useExportAccelerator } from '@hooks/useExportAccelerator';

export const ExportAccelerator: FC = () => {
  const { data: sections, isLoading } = useExportAccelerator();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!sections) {
    return null;
  }

  return (
    <section className={styles.exportAccelerator}>
      {sections.map((section: any) => (
        <div key={section.id} className={styles.section}>
          <Container>
            <div className={styles.content}>
              <Typography variant='h6' weight='semiBold' color='black'>
                {section.title}
              </Typography>

              <Typography variant='body' weight='regular' className={styles.text} color='black'>
                <div dangerouslySetInnerHTML={{ __html: section.description }} />
              </Typography>
            </div>
          </Container>
        </div>
      ))}
    </section>
  );
};
