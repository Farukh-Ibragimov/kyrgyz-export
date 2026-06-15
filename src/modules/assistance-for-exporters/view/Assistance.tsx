import styles from './Assistance.module.scss';
import { IHelpExportersListProps } from '../types/types';
import { Container, Pagination, Typography } from '@shared/ui';
import { TradeHouseCard } from '@shared/ui/cards/tradeHouseCard/view/TradeHouseCard';
import { FC, useEffect, useMemo, useState } from 'react';
import { useAdaptiveItemsPerPage } from '@hooks/useAdaptiveItemsPerPage';
import { useNavigate } from 'react-router-dom';
import { paths } from '@shared/constants/consts';


export const Assistance: FC<IHelpExportersListProps> = ({ tradeHouses, downDescription }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const navigate = useNavigate();

  
  const { itemsPerPage, resetKey } = useAdaptiveItemsPerPage({ desktop: 9, tablet: 8, mobile: 6 });

  useEffect(() => {
    setCurrentPage(1);
  }, [resetKey]);

  const totalPages = Math.ceil(tradeHouses.length / itemsPerPage);

  const paginatedTradeHouses = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return tradeHouses.slice(start, start + itemsPerPage);
  }, [tradeHouses, currentPage, itemsPerPage]);

  return (
    <section className={styles.assistance}>
      <Container className={styles.container}>
        <Typography className={styles.description} variant='microBody' weight='regular' color='black'>  
          <div dangerouslySetInnerHTML={{ __html: downDescription }} />
        </Typography>

        <div className={styles.cardsList}>
          {paginatedTradeHouses.map((item) => (
            <TradeHouseCard 
              key={item.id} 
              {...item} 
              onLearnMoreClick={() => navigate(`${paths.assistForHelpers}/${item.id}`)}
            />
          ))}
        </div>

        {totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        )}
      </Container>
    </section>
  );
};
