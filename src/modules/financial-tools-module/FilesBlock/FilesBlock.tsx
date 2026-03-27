import styles from './FilesBlock.module.scss';
import { Typography } from '@shared/ui';
import { Container } from '@shared/ui/container/view/Container';
import { BriefCard } from '@shared/ui/cards/briefCard/BriefCard';
import React from 'react';
import { useFinance } from '@hooks/useFinance';

export const FilesBlock: React.FC = () => {
  const { data: financeData } = useFinance();

  const files = financeData?.files || [];

  return (
    <section className={styles.section}>
      <Container>
        <div className={styles.filesBlock}>
          <Typography variant='textBlock' className={styles.title}>
            Текстовые файлы
          </Typography>
          
          <div className={styles.filesList}>
            {files.map((file: any) => (
              <BriefCard
                key={file.id}
                title={file.title}
                date={file.data}
                memory={file.pdf ? 'PDF файл' : '0.0 MB'}
                fileUrl={file.pdf}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};