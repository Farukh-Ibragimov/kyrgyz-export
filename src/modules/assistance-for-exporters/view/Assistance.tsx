import styles from './Assistance.module.scss';
import { IHelpExportersListProps } from '../types/types';
import { MultiContainer, Pagination, Typography } from '@shared/ui';
import { TradeHouseCard } from '@shared/ui/cards/tradeHouseCard/view/TradeHouseCard';
import { FC, useMemo, useState } from 'react';

export const Assistance: FC<IHelpExportersListProps> = ({ tradeHouses }) => {
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 9;
  const totalPages = Math.ceil(tradeHouses.length / itemsPerPage);

  const paginatedTradeHouses = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return tradeHouses.slice(start, start + itemsPerPage);
  }, [tradeHouses, currentPage]);

  return (
    <section>
      <MultiContainer className={styles.container}>
        <Typography variant={'microBody'} weight='regular' color={'black'}>
          Центр «Кыргыз Экспорт» предоставляет предпринимателям комплексную поддержку для выхода на
          международные рынки. Мы сопровождаем компании на каждом этапе — от выбора направления и
          подготовки всех необходимых документов до сертификации продукции, оформления лицензий и
          поиска зарубежных партнёров. Наши специалисты помогают минимизировать риски, находить
          новые возможности и обеспечивать соответствие международным требованиям. Благодаря
          консультациям, аналитическим материалам и практическим рекомендациям процесс экспорта
          становится понятным, безопасным и максимально эффективным.
        </Typography>
        <div className={styles.cardsList}>
          {paginatedTradeHouses.map((item) => (
            <TradeHouseCard key={item.id} {...item} />
          ))}
        </div>

        {totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={(val) => setCurrentPage(val)}
          />
        )}
      </MultiContainer>
    </section>
  );
};
