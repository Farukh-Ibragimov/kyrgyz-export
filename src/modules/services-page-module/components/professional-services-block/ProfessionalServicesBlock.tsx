import styles from './ProfessionalServicesBlock.module.scss';
import React from 'react';

export const ProfessionalServicesBlock: React.FC = () => {
  return (
    <section className={styles.professionalServices}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.textBlock}>
            <div className={styles.textContent}>
              <h2 className={styles.title}>
                Профессиональные услуги для роста и развития вашего бизнеса
              </h2>
              <p className={styles.description}>
                Мы предлагаем комплексные решения, которые помогают бизнесу достигать новых высот.
                От консалтинга и разработки стратегии до технической поддержки и маркетинга — наши
                эксперты работают на результат. Мы ценим индивидуальный подход, прозрачность
                процессов и гарантируем измеримый эффект. Узнайте, как команда «Кыргыз Экспорт»
                может стать вашим надёжным партнёром на пути к успеху.
              </p>
            </div>
          </div>

          <div className={styles.imageBlock}></div>
        </div>
      </div>
    </section>
  );
};
