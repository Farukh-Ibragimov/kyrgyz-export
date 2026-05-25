import styles from './StatisticsDescription.module.scss';
import { Typography } from '@shared/ui';
import { Container } from '@shared/ui/container/view/Container';
import { NonSeekableVideo } from '@shared/ui/nonSeekableVideo/NonSeekableVideo';
import { FC } from 'react';

interface StatisticsDescriptionProps {
  sections: Array<{
    id: number;
    title: string;
    description: string;
    video?: string;
    images?: Array<{ id: number; image: string }>;
  }>;
  videoUrl?: string;
}

export const StatisticsDescription: FC<StatisticsDescriptionProps> = ({ sections, videoUrl }) => {
  return (
    <section className={styles.description}>
      <Container className={styles.container}>
        <div className={styles.content}>
          {sections.map((section) => (
            <div key={section.id}>
              <Typography variant='h6' className={styles.title}>
                {section.title}
              </Typography>
              <Typography variant='body' weight='regular' className={styles.text}>
                <div dangerouslySetInnerHTML={{ __html: section.description }} />
              </Typography>
            </div>
          ))}
        </div>

        {videoUrl && (
          <div className={styles.videoContainer}>
            <NonSeekableVideo
              className={styles.video}
              src={videoUrl}
              autoPlay
              muted
              playsInline
            />
          </div>
        )}
      </Container>
    </section>
  );
};
