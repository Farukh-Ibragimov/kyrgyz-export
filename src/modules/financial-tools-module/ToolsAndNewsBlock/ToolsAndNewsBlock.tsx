import styles from './ToolsAndNewsBlock.module.scss';
import { useFinance } from '@hooks/useFinance';
import { useNews } from '@hooks/useNews';
import { paths } from '@shared/constants/consts';
import { applyImageFallback, resolveImageUrl } from '@shared/lib/resolveAssetUrl';
import { Typography } from '@shared/ui';
import { CustomButton } from '@shared/ui/button/view/CustomButton';
import { NewsCard } from '@shared/ui/cards/newsCard/view/NewsCard';
import { Container } from '@shared/ui/container/view/Container';
import type { NewsItem } from '../../../types/api';

export const ToolsAndNewsBlock: React.FC = () => {
  const { data: financeBlockData, isLoading } = useFinance();
  const { data: newsData } = useNews();

  if (isLoading) {
    return <div>Loading block...</div>;
  }

  const newsItems = newsData?.results?.slice(0, 3) || [];

  return (
    <section className={styles.section}>
      <Container className={styles.toolsAndNewsContainer}>
        <div className={styles.toolsBlock}>
          <Typography variant='h6' className={styles.toolsTitle}>
            {financeBlockData?.title}
          </Typography>

          <Typography variant='body' weight='regular' className={styles.toolsText}>
            <div dangerouslySetInnerHTML={{ __html: financeBlockData?.first_description || '' }} />
          </Typography>

          <div className={styles.imagesRow}>
            {financeBlockData?.images?.map((image) => (
              <div key={image.id} className={styles.imageContainer}>
                <img
                  src={resolveImageUrl(image.image)}
                  alt={financeBlockData.title}
                  className={styles.image}
                  onError={applyImageFallback}
                />
              </div>
            ))}
          </div>

          <Typography variant='body' weight='regular' className={styles.toolsText}>
            <div dangerouslySetInnerHTML={{ __html: financeBlockData?.second_description || '' }} />
          </Typography>
        </div>

        <div className={styles.newsBlock}>
          <Typography variant='textBlock' className={styles.newsTitle}>
            Новости
          </Typography>

          <div className={styles.newsList}>
            {newsItems.map((news: NewsItem) => (
              <NewsCard
                key={news.id}
                imageUrl={resolveImageUrl(news.images?.[0]?.image)}
                title={news.title}
                date={news.date}
                ministry={news.category}
                description={news.description?.replace(/<[^>]*>/g, '') || ''}
              />
            ))}
          </div>

          <div className={styles.newsButton}>
            <CustomButton
              color='blue'
              variant='secondary'
              size='md'
              link={paths.news}
              className={styles.newButton}
              withArrows={false}
            >
              Все новости
            </CustomButton>
          </div>
        </div>
      </Container>
    </section>
  );
};
