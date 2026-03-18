import styles from './ExportStepsPromo.module.scss';
import { CustomButton } from '@shared/ui/button/view/CustomButton';
import { FC } from 'react';
import { useNavigate } from 'react-router-dom';
import { paths } from '@shared/constants/consts';
import { Container } from '@shared/ui/container/view/Container';
import { Typography } from '@shared/ui';

export const ExportStepsPromo: FC = () => {
  const navigate = useNavigate();

  const handleButtonClick = () => {
    navigate(paths.stepsToExport);
  };

  return (
    <section className={styles.exportStepsPromo}>
      <Container className={styles.container}>
        <div className={styles.content}>
          <Typography variant='h4' className={styles.title}>
            7 шагов для экспорта
          </Typography>
          <Typography variant='largeBody' className={styles.description}>
            Вы хотите успешно экспортировать свою продукцию, но не знаете, с чего начать? Всего за 7
            шагов Агентство поможет вам начать экспортный путь. В руководстве для экспортеров вы
            узнаете все о том, как подготовиться к выходу на международный рынок; от определения
            перспективных экспортных рынков до разработки стратегии выхода на рынок и составления
            плана действий.
          </Typography>

          <CustomButton
            color='blue'
            variant='secondary'
            onClick={handleButtonClick}
            className={styles.button}
            withArrows={false}
          >
            Подробнее
          </CustomButton>
        </div>
      </Container>
    </section>
  );
};
