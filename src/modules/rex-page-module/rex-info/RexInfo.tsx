import styles from './RexInfo.module.scss';
import { Typography } from '@shared/ui';
import { Container } from '@shared/ui/container/view/Container';
import { FC } from 'react';
import { IconDocument } from '@shared/assets/icons/Icons';
import classNames from 'classnames';
import { 
  useRexGeneralInfo, 
  useRexVideos, 
  useRexLinks 
} from '@hooks/useRex';

export const RexInfo: FC = () => {
  const { data: generalInfo = [], isLoading: isGeneralLoading } = useRexGeneralInfo();
  const { data: videos = [], isLoading: isVideosLoading } = useRexVideos();
  const { data: links = [], isLoading: isLinksLoading } = useRexLinks();

  const isLoading = isGeneralLoading || isVideosLoading || isLinksLoading;

  if (isLoading) return <div>Loading...</div>;

  const mainInfo = generalInfo[0] || { title: 'Общая информация о REX', description: '' };

  return (
    <section className={styles.infoBlock}>
      <Container className={styles.container}>
        <div className={styles.videoAdaptiveMobileBlock}>
          <Typography variant='section'>Видеоматериалы</Typography>
          <div className={styles.videoAdapt}>
            {videos.map((vid) => (
              <div key={vid.id} className={styles.videoContainer}>
                <iframe
                  src={vid.youtube.replace('watch?v=', 'embed/')}
                  title={vid.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className={styles.videoFrame}
                />
              </div>
            ))}
          </div>
        </div>
        <div className={classNames(styles.textBlock, styles.shadow)}>
          <Typography variant='h6'>{mainInfo.title}</Typography>
          <div 
            className={styles.shortDesc} 
            dangerouslySetInnerHTML={{ __html: mainInfo.description }} 
          />
        </div>
        <div className={styles.side}>
          <div className={classNames(styles.vidBlock, styles.shadow)}>
            <Typography variant='section'>Видеоматериалы</Typography>
            <div className={styles.video}>
              {videos.map((vid) => (
                <div key={vid.id} className={styles.videoContainer}>
                  <iframe
                    src={vid.youtube.replace('watch?v=', 'embed/')}
                    title={vid.title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className={styles.videoFrame}
                  />
                </div>
              ))}
            </div>
          </div>
          <div className={styles.shadow}>
            <Typography variant='section'>Информационные материалы</Typography>
            <ul>
              {links
                .find((category) => category.title === 'Информационные материалы')
                ?.links.map((link) => (
                  <li key={link.id}>
                    <a href={link.link} target='_blank' rel='noopener noreferrer' className={styles.linkItem}>
                      <IconDocument color='currentColor' />
                      <Typography variant='microBody' className={styles.label}>
                        {link.link_name}
                      </Typography>
                    </a>
                  </li>
                )) || []}
            </ul>
          </div>
          <div className={styles.shadow}>
            <Typography variant='section'>Полезные ссылки</Typography>
            <ul>
              {links
                .find((category) => category.title === 'Полезные ссылки')
                ?.links.map((link) => (
                  <li key={link.id}>
                    <a href={link.link} target='_blank' rel='noopener noreferrer' className={styles.linkItem}>
                      <IconDocument color='currentColor' />
                      <Typography variant='microBody' className={styles.label}>
                        {link.link_name}
                      </Typography>
                    </a>
                  </li>
                )) || []}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
};
