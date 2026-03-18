export interface ReviewItem {
  id: number;
  imageUrl: string;
  title: string;
  date: string;
  ministry: string;
  description: string;
}

export const reviewsData: ReviewItem[] = [
  {
    id: 1,
    imageUrl:
      'https://ru.kabar.kg/media/images/097d2ee3-0227-.max-.2e16d0ba.format-webp.fill-1668x1014.webp',
    title: 'Отчет по мировым экспортным трендам 2025',
    date: '12.08.25',
    ministry: 'Минэкономики КР',
    description:
      'в этом обзоре рассказывается о том, какие направления экспорта будут самыми прибыльными в 2025 году и на что стоит обрати...',
  },
  {
    id: 2,
    imageUrl:
      'https://ru.kabar.kg/media/images/photo_53527011.max-2560x1440.format-webp.jpegquality-90.webp',
    title: 'Перспективные рынки Азии',
    date: '12.08.25',
    ministry: 'Центр «Кыргыз Экспорт»',
    description:
      'здесь описаны страны Азии, куда выгодно экспортировать товары, а также какие особенности нужно учитывать при выходе на...',
  },
];
