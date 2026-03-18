export interface TradeHouseItem {
  id: number;
  imageUrl: string;
  title: string;
  description: string;
}

export const tradeHousesData: TradeHouseItem[] = [
  {
    id: 1,
    imageUrl:
      'https://infolist.kiev.ua/wp-content/uploads/2025/10/infolist.kiev.ua/img-0144_142d78.jpg',
    title: 'Открытие нового торгового дома в Казани',
    description:
      'В Казани начал работу новый торговый дом с широким ассортиментом товаров для дома, ремонта и строительства.',
  },
  {
    id: 2,
    imageUrl:
      'https://www.advantour.com/russia/images/city/novosibirsk/novosibirsk-academic-town.jpg',
    title: 'Торговый дом в Новосибирске расширил ассортимент',
    description:
      'В торговом доме добавлены новые категории товаров — от электроники до товаров для дачи и сада.',
  },
  {
    id: 3,
    imageUrl:
      'https://www.ashokaonemall.com/images/blog/exciting-end-of-season-sale-at-ashoka-one-mall-starting-soon.jpg',
    title: 'Сезонные скидки в торговых домах начались',
    description:
      'Осенние распродажи стартовали во всех торговых домах сети. Скидки до 50% на популярные категории товаров.',
  },
  //далее можно добавить
];
