import styles from '@shared/ui/filter-bar/view/FilterBar.module.scss';
import { FC } from 'react';
import { ExhibitionsList } from '@modules/exhibitions-block';
import { FilterBar } from '@shared/ui/filter-bar/view/FilterBar';
import { DataHeroBlock, events } from '@shared/constants/consts';
import { CustomHeroBlock } from '@modules/custom-hero-block';

export const ListExhibitionsPage: FC = () => {
  return (
    <>
      <CustomHeroBlock data={DataHeroBlock.exhibitions} />
      <div className={styles.filt}>
        <FilterBar />
      </div>
      <ExhibitionsList events={events} />
    </>
  );
};
