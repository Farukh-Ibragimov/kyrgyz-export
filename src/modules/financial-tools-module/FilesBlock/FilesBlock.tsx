import styles from './FilesBlock.module.scss';
import { Typography } from '@shared/ui';
import { Container } from '@shared/ui/container/view/Container';
import { BriefCard } from '@shared/ui/cards/briefCard/BriefCard';
import React from 'react';

export const FilesBlock: React.FC = () => {
  const files = [
    {
      id: '1',
      title: 'Практическое руководство по финансированию...',
      date: '07.07.2025',
      memory: '1.2 MB',
      downloadId: '1'
    },
    {
      id: '2',
      title: 'Как снизить риски при экспорте: кредитование...',
      date: '07.07.2025',
      memory: '1.2 MB',
      downloadId: '2'
    },
    {
      id: '3',
      title: 'Финансовые инструменты для поддержки экс...',
      date: '07.07.2025',
      memory: '1.2 MB',
      downloadId: '3'
    }
  ];

  return (
    <section className={styles.section}>
      <Container>
        <div className={styles.filesBlock}>
          <Typography variant='textBlock' className={styles.title}>
            Текстовые файлы
          </Typography>
          
          <div className={styles.filesList}>
            {files.map((file) => (
              <BriefCard
                key={file.id}
                title={file.title}
                date={file.date}
                memory={file.memory}
                downloadId={file.downloadId}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};