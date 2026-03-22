import { FC } from 'react';
import { DataHeroBlock, newsEvents } from '@shared/constants/consts';
import { CustomHeroBlock } from '@modules/custom-hero-block';
import { NewsList } from '@modules/news-block';

export const NewsPage: FC = () => {
  return (
    <>
      <CustomHeroBlock data={DataHeroBlock.news} />
      <NewsList news={newsEvents} />
    </>
  );
};
