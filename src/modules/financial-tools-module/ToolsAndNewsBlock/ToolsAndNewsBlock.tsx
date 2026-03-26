import { newsItems } from './data/newsData';
import styles from './ToolsAndNewsBlock.module.scss';
import { useFinanceBlock } from '@shared/hooks/useMainPageData';
import { paths } from '@shared/constants/consts';
import { Typography } from '@shared/ui';
import { CustomButton } from '@shared/ui/button/view/CustomButton';
import { NewsCard } from '@shared/ui/cards/newsCard/view/NewsCard';
import { Container } from '@shared/ui/container/view/Container';
import React from 'react';
import { Link } from 'react-router-dom';

export const ToolsAndNewsBlock: React.FC = () => {
  const { data: financeBlockData, isLoading } = useFinanceBlock();

  if (isLoading) {
    return <div>Loading block...</div>;
  }

  const financialImages = [
    {
      id: 1,
      src: 'https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcRJFlvrzuPoyKZWyHku47VD55GUbuDEYWM4YC3kNcbhYb4PPUel',
      alt: 'Экспортное кредитование',
      link: '/financing/credits',
    },
    {
      id: 2,
      src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkVBh4dnBURAyxjJp-6aJgLjVGDNLeCOLIcS32u3oYVm0dHgon',
      alt: 'Страхование рисков',
      link: '/financing/insurance',
    },
    {
      id: 3,
      src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTscM1lwfmfqKKHlLDM6Gq0Nk64P9cjiVip9mhynkGCtPIy0NrR',
      alt: 'Государственные гарантии',
      link: '/financing/guarantees',
    },
  ];

  return (
    <section className={styles.section}>
      <Container className={styles.toolsAndNewsContainer}>
        <div className={styles.toolsBlock}>
          <Typography variant='h6' className={styles.toolsTitle}>
            {financeBlockData?.title}
          </Typography>

          <Typography variant='body' weight='regular' className={styles.toolsText}>
            Финансовые инструменты помогают экспортёрам развивать бизнес, снижать риски и получать
            стабильную прибыль при работе с иностранными партнёрами. Одним из основных инструментов
            является экспортное кредитование — это когда банки предоставляют кредиты компаниям для
            производства и поставки товаров за рубеж. Такой вид поддержки особенно важен для малого
            и среднего бизнеса.
          </Typography>

          <div className={styles.imagesRow}>
            {financialImages.map((image) => (
              <Link key={image.id} to={image.link} className={styles.imageLink}>
                <div className={styles.imageContainer}>
                  <img src={image.src} alt={image.alt} className={styles.image} />
                </div>
              </Link>
            ))}
          </div>

          <Typography variant='body' weight='regular' className={styles.toolsText}>
            Другой важный инструмент — страхование экспортных рисков. Оно защищает компанию от
            убытков, если иностранный покупатель не оплатит товар или нарушит условия контракта.
            Этим обычно занимаются государственные или частные страховые агентства.
            <br />
            Также популярным инструментом является факторинг — когда экспортёр получает деньги от
            банка сразу после отправки товара, а банк потом сам получает оплату от покупателя. Это
            помогает компаниям быстро вернуть оборотные средства.
            <br />
            Помимо этого, существуют гарантии и субсидии, предоставляемые государством. Они делают
            экспорт более доступным, уменьшают финансовую нагрузку и стимулируют выход на
            международные рынки.
            <br />
            Все эти инструменты создают условия для безопасного и успешного развития внешней
            торговли, особенно для молодых и растущих компаний.
            <br />
            Кроме банковских программ и страхования, экспортёрам доступны финансовые консультации и
            образовательные программы. Такие услуги помогают компаниям лучше понимать международные
            рынки, валютные риски и правовые особенности экспортных сделок. Это особенно важно для
            новичков, которые только начинают работать с зарубежными партнёрами.
            <br />
            Большое значение имеет и валютное хеджирование — инструмент, который защищает экспортёра
            от потерь при изменении валютного курса. Например, если курс доллара или евро внезапно
            вырастет или упадёт, компания всё равно получит заранее оговорённую сумму. Это делает
            финансовое планирование более стабильным и надёжным.
            <br />
            Многие страны, включая Кыргызстан, развивают государственные программы поддержки
            экспорта. Они включают субсидии на транспортные расходы, обучение сотрудников, помощь в
            сертификации продукции и участии в международных выставках. Такие меры стимулируют
            предпринимателей выходить на новые рынки и повышать конкурентоспособность.
          </Typography>
        </div>

        <div className={styles.newsBlock}>
          <Typography variant='textBlock' className={styles.newsTitle}>
            Новости
          </Typography>

          <div className={styles.newsList}>
            {newsItems.map((news) => (
              <NewsCard
                key={news.id}
                imageUrl={news.imageUrl}
                title={news.title}
                date={news.date}
                ministry={news.ministry}
                description={news.description}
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
