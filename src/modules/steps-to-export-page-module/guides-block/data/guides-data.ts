export interface GuideItem {
  id: number;
  title: string;
  description: string;
  additionalInfo: string;
}

export const guidesData: GuideItem[] = [
  {
    id: 1,
    title: 'Как провести SWOT-анализ компании',
    description:
      'пошаговое объяснение, как определить сильные и слабые стороны компании, чтобы построить правильную стратегию для экспорта.',
    additionalInfo: 'Сектор',
  },
  {
    id: 2,
    title: 'Планирование логистики для экспорта',
    description:
      'простое руководство о том, как правильно рассчитать транспортные расходы, выбрать подходящий способ доставки и уменьшить затраты.',
    additionalInfo: 'Сектор',
  },
];
