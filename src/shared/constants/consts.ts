import { IHeroBlockData } from '@modules/custom-hero-block/types/types';
import { IEventItem } from '@modules/exhibitions-block/exhibitions-list/types/types';
import { INewsItem } from '@modules/news-block/types/types';
import { IconCall, IconLocation, IconMail } from '@shared/assets/icons/Icons';
import { IconInstagram, IconTelegram, IconYoutube } from '@shared/assets/icons/Logos';
import { FilterConfig } from '@shared/ui/filter-bar/types/types';
export const BASE_URL = import.meta.env.VITE_API_URL;
// удалить при подключении к беку
import AboutBackgroundImage from '@shared/assets/images/AboutPageHeroBackground.png';
import AcademyHeroBackground from '@shared/assets/images/AcademyExport.jpg';
import AnalyticsHeroBackground from '@shared/assets/images/AnalyticsHeroBackground.jpg';
import CertificationHeroBackground from '@shared/assets/images/CertificationHero.jpg';
import ExportCaravanHeroBackground from '@shared/assets/images/ExportCaravanHeroBackground.jpg';
import FinancialToolsHeroBackground from '@shared/assets/images/FinancialToolsHeroBackground.jpg';
import PartnersHeroBackground from '@shared/assets/images/PartnersHeroBackground.jpg';
import RexHeroBachground from '@shared/assets/images/RexPageHero.jpg';
import ServicesHeroBackground from '@shared/assets/images/ServicesBackground.jpg';
import StatisticsBackground from '@shared/assets/images/StatisticsHeroBlock.jpg';
import StepsHeroBackground from '@shared/assets/images/StepsToExportHeroBG.jpg';
import TradeHousesBackground from '@shared/assets/images/TradeHousesHeroBackground.jpg';
import VendorsHeroBackground from '@shared/assets/images/VendorsPageHero.png';
import { SearchItem } from '@modules/search-page-block/types/types';
//

export const paths = {
  main: '/',
  error: '*',
  loading: '/loading',
  about: '/about',
  home: '/home',
  listExhibitions: '/exhibitions',
  statistics: '/statistics',
  tradeHouses: '/tradeHouses',
  stepsToExport: '/stepsToExport',
  services: '/services',
  academy: '/academy',
  financialTools: '/financialTools',
  analytics: '/analytics',
  exportCaravan: '/exportCaravan',
  staff: '/staff',
  staffDetails: '/staff/:departmentId',
  certification: '/certification',
  partners: '/partners',
  rex: '/rex',
  vendors: '/vendors',
  vendor: '/vendors/:vendor',
  assistForHelpers: '/assistForHelpers',
  news: '/news',
  exportAccelerator: '/exportAccelerator',
  test: '/test',
  newsDetails: '/news/:id',
  search: '/search',
};

export const namesMap: Record<string, string> = {
  '': 'Главная',
  error: 'Страница не найдена',
  loading: 'Загрузка...',
  about: 'О центре',
  home: 'Домой',
  rex: 'REX',
  vendors: 'Поставщики услуг',
  exhibitions: 'Список выставок и торговых миссий',
  statistics: 'Статистика',
  tradeHouses: 'Торговые дома и представительства',
  stepsToExport: 'Шаги к экспорту',
  services: 'Услуги',
  academy: 'Академия экспорта',
  financialTools: 'Финансовые инструменты',
  analytics: 'Аналитика',
  exportCaravan: 'Export Caravan',
  staff: 'Структура центра',
  staffDetails: 'Руководство и административный отдел',
  certification: 'Сертификация',
  partners: 'Партнеры',
  leadership: 'Руководство и административный отдел',
  exportDevelopment: 'Отдел по развитию экспорта',
  financialEconomic: 'Финансово-экономический отдел',
  marketingInternational: 'Отдел маркетинга и международных связей',
  assistForHelpers: 'Помощь экспортерам',
  news: 'Новости и события',
  exportAccelerator: 'Экспортный акселератор',
  search: 'Поиск по сайту',
};

//Fix-me: Удалить когда бэк подтянется
export const searchData: SearchItem[] = [
  {
    id: 'analytics-1',
    title: 'Экспортная аналитика 2024',
    description: 'Обзор ключевых рынков и трендов экспорта',
    date: '12.01.2024',
    sector: 'Аналитика',
    imageUrl: '/images/analytics.jpg',
    path: '/analytics',
    keywords: ['аналитика', 'экспорт', 'рынки'],
  },
  {
    id: 'caravan-1',
    title: 'Export Caravan в Узбекистан',
    description: 'Международная торговая миссия',
    date: '05.02.2024',
    sector: 'Export Caravan',
    imageUrl: '/images/caravan.jpg',
    path: '/exportCaravan',
    keywords: ['caravan', 'миссия', 'узбекистан'],
  },
  {
    id: 'analytics-2',
    title: 'Экспортная аналитика 2024',
    description: 'Обзор ключевых рынков и трендов экспорта',
    date: '12.01.2024',
    sector: 'Аналитика',
    imageUrl: '/images/analytics.jpg',
    path: '/analytics',
    keywords: ['аналитика', 'экспорт', 'рынки'],
  },
  {
    id: 'analytics-3',
    title: 'Экспортная аналитика 2024',
    description: 'Обзор ключевых рынков и трендов экспорта',
    date: '12.01.2024',
    sector: 'Аналитика',
    imageUrl: '/images/analytics.jpg',
    path: '/analytics',
    keywords: ['аналитика', 'экспорт', 'рынки'],
  },
  {
    id: 'analytics-4',
    title: 'Экспортная аналитика 2024',
    description: 'Обзор ключевых рынков и трендов экспорта',
    date: '12.01.2024',
    sector: 'Аналитика',
    imageUrl: '/images/analytics.jpg',
    path: '/analytics',
    keywords: ['аналитика', 'экспорт', 'рынки'],
  },
  {
    id: 'analytics-5',
    title: 'Экспортная аналитика 2024',
    description: 'Обзор ключевых рынков и трендов экспорта',
    date: '12.01.2024',
    sector: 'Аналитика',
    imageUrl: '/images/analytics.jpg',
    path: '/analytics',
    keywords: ['аналитика', 'экспорт', 'рынки'],
  },
  {
    id: 'analytics-6',
    title: 'Экспортная аналитика 2024',
    description: 'Обзор ключевых рынков и трендов экспорта',
    date: '12.01.2024',
    sector: 'Аналитика',
    imageUrl: '/images/analytics.jpg',
    path: '/analytics',
    keywords: ['аналитика', 'экспорт', 'рынки'],
  },
  {
    id: 'analytics-7',
    title: 'Экспортная аналитика 2024',
    description: 'Обзор ключевых рынков и трендов экспорта',
    date: '12.01.2024',
    sector: 'Аналитика',
    imageUrl: '/images/analytics.jpg',
    path: '/analytics',
    keywords: ['аналитика', 'экспорт', 'рынки'],
  },
  {
    id: 'analytics-8',
    title: 'Экспортная аналитика 2024',
    description: 'Обзор ключевых рынков и трендов экспорта',
    date: '12.01.2024',
    sector: 'Аналитика',
    imageUrl: '/images/analytics.jpg',
    path: '/analytics',
    keywords: ['аналитика', 'экспорт', 'рынки'],
  },
  {
    id: 'analytics-9',
    title: 'Экспортная аналитика 2024',
    description: 'Обзор ключевых рынков и трендов экспорта',
    date: '12.01.2024',
    sector: 'Аналитика',
    imageUrl: '/images/analytics.jpg',
    path: '/analytics',
    keywords: ['аналитика', 'экспорт', 'рынки'],
  },
  {
    id: 'analytics-10',
    title: 'Экспортная аналитика 2024',
    description: 'Обзор ключевых рынков и трендов экспорта',
    date: '12.01.2024',
    sector: 'Аналитика',
    imageUrl: '/images/analytics.jpg',
    path: '/analytics',
    keywords: ['аналитика', 'экспорт', 'рынки'],
  },
  {
    id: 'analytics-11',
    title: 'Экспортная аналитика 2024',
    description: 'Обзор ключевых рынков и трендов экспорта',
    date: '12.01.2024',
    sector: 'Аналитика',
    imageUrl: '/images/analytics.jpg',
    path: '/analytics',
    keywords: ['аналитика', 'экспорт', 'рынки'],
  },
  {
    id: 'analytics-12',
    title: 'Экспортная аналитика 2024',
    description: 'Обзор ключевых рынков и трендов экспорта',
    date: '12.01.2024',
    sector: 'Аналитика',
    imageUrl: '/images/analytics.jpg',
    path: '/analytics',
    keywords: ['аналитика', 'экспорт', 'рынки'],
  },
  {
    id: 'analytics-13',
    title: 'Экспортная аналитика 2024',
    description: 'Обзор ключевых рынков и трендов экспорта',
    date: '12.01.2024',
    sector: 'Аналитика',
    imageUrl: '/images/analytics.jpg',
    path: '/analytics',
    keywords: ['аналитика', 'экспорт', 'рынки'],
  },
  {
    id: 'analytics-14',
    title: 'Экспортная аналитика 2024',
    description: 'Обзор ключевых рынков и трендов экспорта',
    date: '12.01.2024',
    sector: 'Аналитика',
    imageUrl: '/images/analytics.jpg',
    path: '/analytics',
    keywords: ['аналитика', 'экспорт', 'рынки'],
  },
  {
    id: 'analytics-15',
    title: 'Экспортная аналитика 2024',
    description: 'Обзор ключевых рынков и трендов экспорта',
    date: '12.01.2024',
    sector: 'Аналитика',
    imageUrl: '/images/analytics.jpg',
    path: '/analytics',
    keywords: ['аналитика', 'экспорт', 'рынки'],
  },
];

export const languages = [
  { id: 'ru', label: 'RUS' },
  { id: 'ky', label: 'KY' },
  { id: 'en', label: 'EN' },
];

export const headerNav = [
  { label: 'Аналитика', path: paths.analytics },
  { label: 'Ближайшие выставки и мероприятия', path: paths.listExhibitions },
  { label: 'Академия экспорта', path: paths.academy },
];

export const headerBurgerNav = [
  { label: 'Главная', path: paths.main },
  { label: 'Аналитика', path: paths.analytics },
  { label: 'Ближайшие выставки и мероприятия', path: paths.listExhibitions },
  { label: 'Академия экспорта', path: paths.academy },
];

export const footerNav = [
  {
    links: [
      { label: 'О центре', path: paths.about },
      { label: 'Услуги', path: paths.services },
      { label: 'Полезные материалы', path: paths.certification },
    ],
  },
  {
    links: [
      { label: 'Шаги к экспорту', path: paths.stepsToExport },
      { label: 'Финансовые инструменты экспортерам', path: paths.financialTools },
      { label: 'Экспортный акселератор', path: paths.exportAccelerator },
    ],
  },
  {
    links: [
      { label: 'Торговые дома и представительства', path: paths.tradeHouses },
      { label: 'Ближайшие выставки и мероприятия', path: paths.listExhibitions },
      { label: 'Новости и события', path: paths.news },
    ],
  },
  {
    links: [
      { label: 'Академия экспорта', path: paths.academy },
      { label: 'Партнеры', path: paths.partners },
    ],
  },
];

export const footerNavAdaptive = [
  {
    links: [
      { label: 'О центре', path: paths.about },
      { label: 'Услуги', path: paths.services },
      { label: 'Полезные материалы', path: paths.certification },
      { label: 'Торговые дома и представительства', path: paths.tradeHouses },
      { label: 'Ближайшие выставки и мероприятия', path: paths.listExhibitions },
      { label: 'Новости и события', path: paths.news },
    ],
  },
  {
    links: [
      { label: 'Шаги к экспорту', path: paths.stepsToExport },
      { label: 'Финансовые инструменты экспортерам', path: paths.financialTools },
      { label: 'Экспортный акселератор', path: paths.exportAccelerator },
      { label: 'Торговые дома и представительства', path: paths.tradeHouses },
      { label: 'Академия экспорта', path: paths.academy },
      { label: 'Партнеры', path: paths.partners },
    ],
  },
];

export const NewsFilters = [
  { key: 'all', label: 'Все новости' },
  { key: 'announcements', label: 'Анонсы' },
  { key: 'reports', label: 'Отчеты' },
  { key: 'pressReleases', label: 'Пресс-релизи' },
] as const;
export type NewsFilterKey = (typeof NewsFilters)[number]['key'];

export const AnalyticsTabs = [
  { key: 'analytics', label: 'Аналитика' },
  { key: 'profiles', label: 'Профили рынков' },
  { key: 'roadmap', label: 'Страновой путеводитель' },
];
export type AnalyticsFilterKey = (typeof AnalyticsTabs)[number]['key'];

//Fix-me
export const newsEvents: INewsItem[] = [
  {
    id: 1,
    images: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      // {
      //   url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      //   alt: 'Новость 1 — фото 1',
      // },
      // {
      //   url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      //   alt: 'Новость 1 — фото 2',
      // },
      // {
      //   url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      //   alt: 'Новость 1 — фото 3',
      // },
    ],
    date: '09.09.25',
    title: 'Заголовок новости 1 — короткий и ёмкий (до 120 символов)',
    description:
      'Краткое описание новости (до 200 символов). Пример текста, дающий пользователю понимание содержания карточки. Здесь можно добавить немного деталей, чтобы описание стало полным и ровно 200.',
    fullDesc:
      'Полное описание новости. Пример текста, дающий пользователю понимание содержания карточки. ТдотШТДОЛТЩДШАТМШЩЫАТЩМШЫАДШМТДАТМЛДАТВДЛМТАВДМТАОДТМАВ.',
    sector: 'Сектор',
    category: 'announcements',
  },
  {
    id: 2,
    images: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
    ],
    date: '08.09.25',
    title: 'Заголовок новости 2 — аналитический обзор отрасли',
    description:
      'Краткое описание аналитической новости. Основные выводы, цифры и тренды, которые будут полезны читателю и помогут быстро понять суть материала.',
    fullDesc:
      'Полное описание новости. Пример текста, дающий пользователю понимание содержания карточки. ТдотШТДОЛТЩДШАТМШЩЫАТЩМШЫАДШМТДАТМЛДАТВДЛМТАВДМТАОДТМАВ.',
    sector: 'Экономика',
    category: 'announcements',
  },
  {
    id: 3,
    images: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
    ],
    date: '07.09.25',
    title: 'Заголовок новости 3 — анонс важного события',
    description:
      'Краткое описание аналитической новости. Основные выводы, цифры и тренды, которые будут полезны читателю и помогут быстро понять суть материала.',
    fullDesc:
      'Полное описание новости. Пример текста, дающий пользователю понимание содержания карточки. ТдотШТДОЛТЩДШАТМШЩЫАТЩМШЫАДШМТДАТМЛДАТВДЛМТАВДМТАОДТМАВ.',
    sector: 'Мероприятия',
    category: 'reports',
  },
  {
    id: 4,
    images: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
    ],
    date: '06.09.25',
    title: 'Заголовок новости 4 — итоги прошедшего мероприятия',
    description:
      'Краткое описание аналитической новости. Основные выводы, цифры и тренды, которые будут полезны читателю и помогут быстро понять суть материала.',
    fullDesc:
      'Полное описание новости. Пример текста, дающий пользователю понимание содержания карточки. ТдотШТДОЛТЩДШАТМШЩЫАТЩМШЫАДШМТДАТМЛДАТВДЛМТАВДМТАОДТМАВ.',
    sector: 'Бизнес',
    category: 'reports',
  },
  {
    id: 5,
    images: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
    ],
    date: '05.09.25',
    title: 'Заголовок новости 5 — обновления внутри компании',
    description:
      'Краткое описание аналитической новости. Основные выводы, цифры и тренды, которые будут полезны читателю и помогут быстро понять суть материала.',
    fullDesc:
      'Полное описание новости. Пример текста, дающий пользователю понимание содержания карточки. ТдотШТДОЛТЩДШАТМШЩЫАТЩМШЫАДШМТДАТМЛДАТВДЛМТАВДМТАОДТМАВ.',
    sector: 'Компания',
    category: 'pressReleases',
  },
  {
    id: 6,
    images: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
    ],
    date: '04.09.25',
    title: 'Заголовок новости 6 — корпоративные достижения',
    description:
      'Краткое описание аналитической новости. Основные выводы, цифры и тренды, которые будут полезны читателю и помогут быстро понять суть материала.',
    fullDesc:
      'Полное описание новости. Пример текста, дающий пользователю понимание содержания карточки. ТдотШТДОЛТЩДШАТМШЩЫАТЩМШЫАДШМТДАТМЛДАТВДЛМТАВДМТАОДТМАВ.',
    sector: 'Компания',
    category: 'pressReleases',
  },
  {
    id: 7,
    images: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
    ],
    date: '04.09.25',
    title: 'Заголовок новости 6 — корпоративные достижения',
    description:
      'Краткое описание аналитической новости. Основные выводы, цифры и тренды, которые будут полезны читателю и помогут быстро понять суть материала.',
    fullDesc:
      'Полное описание новости. Пример текста, дающий пользователю понимание содержания карточки. ТдотШТДОЛТЩДШАТМШЩЫАТЩМШЫАДШМТДАТМЛДАТВДЛМТАВДМТАОДТМАВ.',
    sector: 'Компания',
    category: 'pressReleases',
  },
  {
    id: 8,
    images: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
    ],
    date: '04.09.25',
    title: 'Заголовок новости 6 — корпоративные достижения',
    description:
      'Краткое описание аналитической новости. Основные выводы, цифры и тренды, которые будут полезны читателю и помогут быстро понять суть материала.',
    fullDesc:
      'Полное описание новости. Пример текста, дающий пользователю понимание содержания карточки. ТдотШТДОЛТЩДШАТМШЩЫАТЩМШЫАДШМТДАТМЛДАТВДЛМТАВДМТАОДТМАВ.',
    sector: 'Компания',
    category: 'pressReleases',
  },
  {
    id: 9,
    images: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
    ],
    date: '04.09.25',
    title: 'Заголовок новости 6 — корпоративные достижения',
    description:
      'Краткое описание аналитической новости. Основные выводы, цифры и тренды, которые будут полезны читателю и помогут быстро понять суть материала.',
    fullDesc:
      'Полное описание новости. Пример текста, дающий пользователю понимание содержания карточки. ТдотШТДОЛТЩДШАТМШЩЫАТЩМШЫАДШМТДАТМЛДАТВДЛМТАВДМТАОДТМАВ.',
    sector: 'Компания',
    category: 'pressReleases',
  },
  {
    id: 10,
    images: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
    ],
    date: '04.09.25',
    title: 'Заголовок новости 6 — корпоративные достижения',
    description:
      'Краткое описание аналитической новости. Основные выводы, цифры и тренды, которые будут полезны читателю и помогут быстро понять суть материала.',
    fullDesc:
      'Полное описание новости. Пример текста, дающий пользователю понимание содержания карточки. ТдотШТДОЛТЩДШАТМШЩЫАТЩМШЫАДШМТДАТМЛДАТВДЛМТАВДМТАОДТМАВ.',
    sector: 'Компания',
    category: 'pressReleases',
  },
  {
    id: 11,
    images: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
    ],
    date: '04.09.25',
    title: 'Заголовок новости 6 — корпоративные достижения',
    description:
      'Краткое описание аналитической новости. Основные выводы, цифры и тренды, которые будут полезны читателю и помогут быстро понять суть материала.',
    fullDesc:
      'Полное описание новости. Пример текста, дающий пользователю понимание содержания карточки. ТдотШТДОЛТЩДШАТМШЩЫАТЩМШЫАДШМТДАТМЛДАТВДЛМТАВДМТАОДТМАВ.',
    sector: 'Компания',
    category: 'pressReleases',
  },
  {
    id: 12,
    images: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
    ],
    date: '04.09.25',
    title: 'Заголовок новости 6 — корпоративные достижения',
    description:
      'Краткое описание аналитической новости. Основные выводы, цифры и тренды, которые будут полезны читателю и помогут быстро понять суть материала.',
    fullDesc:
      'Полное описание новости. Пример текста, дающий пользователю понимание содержания карточки. ТдотШТДОЛТЩДШАТМШЩЫАТЩМШЫАДШМТДАТМЛДАТВДЛМТАВДМТАОДТМАВ.',
    sector: 'Компания',
    category: 'pressReleases',
  },
  {
    id: 13,
    images: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
    ],
    date: '04.09.25',
    title: 'Заголовок новости 6 — корпоративные достижения',
    description:
      'Краткое описание аналитической новости. Основные выводы, цифры и тренды, которые будут полезны читателю и помогут быстро понять суть материала.',
    fullDesc:
      'Полное описание новости. Пример текста, дающий пользователю понимание содержания карточки. ТдотШТДОЛТЩДШАТМШЩЫАТЩМШЫАДШМТДАТМЛДАТВДЛМТАВДМТАОДТМАВ.',
    sector: 'Компания',
    category: 'pressReleases',
  },
  {
    id: 14,
    images: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
    ],
    date: '04.09.25',
    title: 'Заголовок новости 6 — корпоративные достижения',
    description:
      'Краткое описание аналитической новости. Основные выводы, цифры и тренды, которые будут полезны читателю и помогут быстро понять суть материала.',
    fullDesc:
      'Полное описание новости. Пример текста, дающий пользователю понимание содержания карточки. ТдотШТДОЛТЩДШАТМШЩЫАТЩМШЫАДШМТДАТМЛДАТВДЛМТАВДМТАОДТМАВ.',
    sector: 'Компания',
    category: 'pressReleases',
  },
  {
    id: 15,
    images: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
    ],
    date: '04.09.25',
    title: 'Заголовок новости 6 — корпоративные достижения',
    description:
      'Краткое описание аналитической новости. Основные выводы, цифры и тренды, которые будут полезны читателю и помогут быстро понять суть материала.',
    fullDesc:
      'Полное описание новости. Пример текста, дающий пользователю понимание содержания карточки. ТдотШТДОЛТЩДШАТМШЩЫАТЩМШЫАДШМТДАТМЛДАТВДЛМТАВДМТАОДТМАВ.',
    sector: 'Компания',
    category: 'pressReleases',
  },
  {
    id: 16,
    images: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
    ],
    date: '04.09.25',
    title: 'Заголовок новости 6 — корпоративные достижения',
    description:
      'Краткое описание аналитической новости. Основные выводы, цифры и тренды, которые будут полезны читателю и помогут быстро понять суть материала.',
    fullDesc:
      'Полное описание новости. Пример текста, дающий пользователю понимание содержания карточки. ТдотШТДОЛТЩДШАТМШЩЫАТЩМШЫАДШМТДАТМЛДАТВДЛМТАВДМТАОДТМАВ.',
    sector: 'Компания',
    category: 'pressReleases',
  },
  {
    id: 17,
    images: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
    ],
    date: '04.09.25',
    title: 'Заголовок новости 6 — корпоративные достижения',
    description:
      'Краткое описание аналитической новости. Основные выводы, цифры и тренды, которые будут полезны читателю и помогут быстро понять суть материала.',
    fullDesc:
      'Полное описание новости. Пример текста, дающий пользователю понимание содержания карточки. ТдотШТДОЛТЩДШАТМШЩЫАТЩМШЫАДШМТДАТМЛДАТВДЛМТАВДМТАОДТМАВ.',
    sector: 'Компания',
    category: 'pressReleases',
  },
  {
    id: 18,
    images: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
    ],
    date: '04.09.25',
    title: 'Заголовок новости 6 — корпоративные достижения',
    description:
      'Краткое описание аналитической новости. Основные выводы, цифры и тренды, которые будут полезны читателю и помогут быстро понять суть материала.',
    fullDesc:
      'Полное описание новости. Пример текста, дающий пользователю понимание содержания карточки. ТдотШТДОЛТЩДШАТМШЩЫАТЩМШЫАДШМТДАТМЛДАТВДЛМТАВДМТАОДТМАВ.',
    sector: 'Компания',
    category: 'pressReleases',
  },
  {
    id: 19,
    images: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
    ],
    date: '04.09.25',
    title: 'Заголовок новости 6 — корпоративные достижения',
    description:
      'Краткое описание аналитической новости. Основные выводы, цифры и тренды, которые будут полезны читателю и помогут быстро понять суть материала.',
    fullDesc:
      'Полное описание новости. Пример текста, дающий пользователю понимание содержания карточки. ТдотШТДОЛТЩДШАТМШЩЫАТЩМШЫАДШМТДАТМЛДАТВДЛМТАВДМТАОДТМАВ.',
    sector: 'Компания',
    category: 'pressReleases',
  },
  {
    id: 20,
    images: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
    ],
    date: '04.09.25',
    title: 'Заголовок новости 6 — корпоративные достижения',
    description:
      'Краткое описание аналитической новости. Основные выводы, цифры и тренды, которые будут полезны читателю и помогут быстро понять суть материала.',
    fullDesc:
      'Полное описание новости. Пример текста, дающий пользователю понимание содержания карточки. ТдотШТДОЛТЩДШАТМШЩЫАТЩМШЫАДШМТДАТМЛДАТВДЛМТАВДМТАОДТМАВ.',
    sector: 'Компания',
    category: 'pressReleases',
  },
  {
    id: 21,
    images: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
    ],
    date: '04.09.25',
    title: 'Заголовок новости 6 — корпоративные достижения',
    description:
      'Краткое описание аналитической новости. Основные выводы, цифры и тренды, которые будут полезны читателю и помогут быстро понять суть материала.',
    fullDesc:
      'Полное описание новости. Пример текста, дающий пользователю понимание содержания карточки. ТдотШТДОЛТЩДШАТМШЩЫАТЩМШЫАДШМТДАТМЛДАТВДЛМТАВДМТАОДТМАВ.',
    sector: 'Компания',
    category: 'pressReleases',
  },
  {
    id: 22,
    images: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
    ],
    date: '04.09.25',
    title: 'Заголовок новости 6 — корпоративные достижения',
    description:
      'Краткое описание аналитической новости. Основные выводы, цифры и тренды, которые будут полезны читателю и помогут быстро понять суть материала.',
    fullDesc:
      'Полное описание новости. Пример текста, дающий пользователю понимание содержания карточки. ТдотШТДОЛТЩДШАТМШЩЫАТЩМШЫАДШМТДАТМЛДАТВДЛМТАВДМТАОДТМАВ.',
    sector: 'Компания',
    category: 'pressReleases',
  },
  {
    id: 23,
    images: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
    ],
    date: '04.09.25',
    title: 'Заголовок новости 6 — корпоративные достижения',
    description:
      'Краткое описание аналитической новости. Основные выводы, цифры и тренды, которые будут полезны читателю и помогут быстро понять суть материала.',
    fullDesc:
      'Полное описание новости. Пример текста, дающий пользователю понимание содержания карточки. ТдотШТДОЛТЩДШАТМШЩЫАТЩМШЫАДШМТДАТМЛДАТВДЛМТАВДМТАОДТМАВ.',
    sector: 'Компания',
    category: 'pressReleases',
  },
  {
    id: 24,
    images: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
    ],
    date: '04.09.25',
    title: 'Заголовок новости 6 — корпоративные достижения',
    description:
      'Краткое описание аналитической новости. Основные выводы, цифры и тренды, которые будут полезны читателю и помогут быстро понять суть материала.',
    fullDesc:
      'Полное описание новости. Пример текста, дающий пользователю понимание содержания карточки. ТдотШТДОЛТЩДШАТМШЩЫАТЩМШЫАДШМТДАТМЛДАТВДЛМТАВДМТАОДТМАВ.',
    sector: 'Компания',
    category: 'pressReleases',
  },
  {
    id: 25,
    images: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
    ],
    date: '04.09.25',
    title: 'Заголовок новости 6 — корпоративные достижения',
    description:
      'Краткое описание аналитической новости. Основные выводы, цифры и тренды, которые будут полезны читателю и помогут быстро понять суть материала.',
    fullDesc:
      'Полное описание новости. Пример текста, дающий пользователю понимание содержания карточки. ТдотШТДОЛТЩДШАТМШЩЫАТЩМШЫАДШМТДАТМЛДАТВДЛМТАВДМТАОДТМАВ.',
    sector: 'Компания',
    category: 'pressReleases',
  },
  {
    id: 26,
    images: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
    ],
    date: '04.09.25',
    title: 'Заголовок новости 6 — корпоративные достижения',
    description:
      'Краткое описание аналитической новости. Основные выводы, цифры и тренды, которые будут полезны читателю и помогут быстро понять суть материала.',
    fullDesc:
      'Полное описание новости. Пример текста, дающий пользователю понимание содержания карточки. ТдотШТДОЛТЩДШАТМШЩЫАТЩМШЫАДШМТДАТМЛДАТВДЛМТАВДМТАОДТМАВ.',
    sector: 'Компания',
    category: 'pressReleases',
  },
  {
    id: 27,
    images: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
    ],
    date: '04.09.25',
    title: 'Заголовок новости 6 — корпоративные достижения',
    description:
      'Краткое описание аналитической новости. Основные выводы, цифры и тренды, которые будут полезны читателю и помогут быстро понять суть материала.',
    fullDesc:
      'Полное описание новости. Пример текста, дающий пользователю понимание содержания карточки. ТдотШТДОЛТЩДШАТМШЩЫАТЩМШЫАДШМТДАТМЛДАТВДЛМТАВДМТАОДТМАВ.',
    sector: 'Компания',
    category: 'pressReleases',
  },
  {
    id: 28,
    images: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
    ],
    date: '04.09.25',
    title: 'Заголовок новости 6 — корпоративные достижения',
    description:
      'Краткое описание аналитической новости. Основные выводы, цифры и тренды, которые будут полезны читателю и помогут быстро понять суть материала.',
    fullDesc:
      'Полное описание новости. Пример текста, дающий пользователю понимание содержания карточки. ТдотШТДОЛТЩДШАТМШЩЫАТЩМШЫАДШМТДАТМЛДАТВДЛМТАВДМТАОДТМАВ.',
    sector: 'Компания',
    category: 'pressReleases',
  },
  {
    id: 29,
    images: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
    ],
    date: '04.09.25',
    title: 'Заголовок новости 6 — корпоративные достижения',
    description:
      'Краткое описание аналитической новости. Основные выводы, цифры и тренды, которые будут полезны читателю и помогут быстро понять суть материала.',
    fullDesc:
      'Полное описание новости. Пример текста, дающий пользователю понимание содержания карточки. ТдотШТДОЛТЩДШАТМШЩЫАТЩМШЫАДШМТДАТМЛДАТВДЛМТАВДМТАОДТМАВ.',
    sector: 'Компания',
    category: 'pressReleases',
  },
  {
    id: 30,
    images: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
    ],
    date: '04.09.25',
    title: 'Заголовок новости 6 — корпоративные достижения',
    description:
      'Краткое описание аналитической новости. Основные выводы, цифры и тренды, которые будут полезны читателю и помогут быстро понять суть материала.',
    fullDesc:
      'Полное описание новости. Пример текста, дающий пользователю понимание содержания карточки. ТдотШТДОЛТЩДШАТМШЩЫАТЩМШЫАДШМТДАТМЛДАТВДЛМТАВДМТАОДТМАВ.',
    sector: 'Компания',
    category: 'pressReleases',
  },
  {
    id: 31,
    images: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
    ],
    date: '04.09.25',
    title: 'Заголовок новости 6 — корпоративные достижения',
    description:
      'Краткое описание аналитической новости. Основные выводы, цифры и тренды, которые будут полезны читателю и помогут быстро понять суть материала.',
    fullDesc:
      'Полное описание новости. Пример текста, дающий пользователю понимание содержания карточки. ТдотШТДОЛТЩДШАТМШЩЫАТЩМШЫАДШМТДАТМЛДАТВДЛМТАВДМТАОДТМАВ.',
    sector: 'Компания',
    category: 'pressReleases',
  },
  {
    id: 32,
    images: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
    ],
    date: '04.09.25',
    title: 'Заголовок новости 6 — корпоративные достижения',
    description:
      'Краткое описание аналитической новости. Основные выводы, цифры и тренды, которые будут полезны читателю и помогут быстро понять суть материала.',
    fullDesc:
      'Полное описание новости. Пример текста, дающий пользователю понимание содержания карточки. ТдотШТДОЛТЩДШАТМШЩЫАТЩМШЫАДШМТДАТМЛДАТВДЛМТАВДМТАОДТМАВ.',
    sector: 'Компания',
    category: 'pressReleases',
  },
  {
    id: 33,
    images: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
    ],
    date: '04.09.25',
    title: 'Заголовок новости 6 — корпоративные достижения',
    description:
      'Краткое описание аналитической новости. Основные выводы, цифры и тренды, которые будут полезны читателю и помогут быстро понять суть материала.',
    fullDesc:
      'Полное описание новости. Пример текста, дающий пользователю понимание содержания карточки. ТдотШТДОЛТЩДШАТМШЩЫАТЩМШЫАДШМТДАТМЛДАТВДЛМТАВДМТАОДТМАВ.',
    sector: 'Компания',
    category: 'pressReleases',
  },
  {
    id: 34,
    images: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
    ],
    date: '04.09.25',
    title: 'Заголовок новости 6 — корпоративные достижения',
    description:
      'Краткое описание аналитической новости. Основные выводы, цифры и тренды, которые будут полезны читателю и помогут быстро понять суть материала.',
    fullDesc:
      'Полное описание новости. Пример текста, дающий пользователю понимание содержания карточки. ТдотШТДОЛТЩДШАТМШЩЫАТЩМШЫАДШМТДАТМЛДАТВДЛМТАВДМТАОДТМАВ.',
    sector: 'Компания',
    category: 'pressReleases',
  },
  {
    id: 35,
    images: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
    ],
    date: '04.09.25',
    title: 'Заголовок новости 6 — корпоративные достижения',
    description:
      'Краткое описание аналитической новости. Основные выводы, цифры и тренды, которые будут полезны читателю и помогут быстро понять суть материала.',
    fullDesc:
      'Полное описание новости. Пример текста, дающий пользователю понимание содержания карточки. ТдотШТДОЛТЩДШАТМШЩЫАТЩМШЫАДШМТДАТМЛДАТВДЛМТАВДМТАОДТМАВ.',
    sector: 'Компания',
    category: 'pressReleases',
  },
  {
    id: 36,
    images: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
    ],
    date: '04.09.25',
    title: 'Заголовок новости 6 — корпоративные достижения',
    description:
      'Краткое описание аналитической новости. Основные выводы, цифры и тренды, которые будут полезны читателю и помогут быстро понять суть материала.',
    fullDesc:
      'Полное описание новости. Пример текста, дающий пользователю понимание содержания карточки. ТдотШТДОЛТЩДШАТМШЩЫАТЩМШЫАДШМТДАТМЛДАТВДЛМТАВДМТАОДТМАВ.',
    sector: 'Компания',
    category: 'pressReleases',
  },
  {
    id: 37,
    images: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
    ],
    date: '04.09.25',
    title: 'Заголовок новости 6 — корпоративные достижения',
    description:
      'Краткое описание аналитической новости. Основные выводы, цифры и тренды, которые будут полезны читателю и помогут быстро понять суть материала.',
    fullDesc:
      'Полное описание новости. Пример текста, дающий пользователю понимание содержания карточки. ТдотШТДОЛТЩДШАТМШЩЫАТЩМШЫАДШМТДАТМЛДАТВДЛМТАВДМТАОДТМАВ.',
    sector: 'Компания',
    category: 'pressReleases',
  },
  {
    id: 38,
    images: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
    ],
    date: '04.09.25',
    title: 'Заголовок новости 6 — корпоративные достижения',
    description:
      'Краткое описание аналитической новости. Основные выводы, цифры и тренды, которые будут полезны читателю и помогут быстро понять суть материала.',
    fullDesc:
      'Полное описание новости. Пример текста, дающий пользователю понимание содержания карточки. ТдотШТДОЛТЩДШАТМШЩЫАТЩМШЫАДШМТДАТМЛДАТВДЛМТАВДМТАОДТМАВ.',
    sector: 'Компания',
    category: 'pressReleases',
  },
  {
    id: 39,
    images: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
    ],
    date: '04.09.25',
    title: 'Заголовок новости 6 — корпоративные достижения',
    description:
      'Краткое описание аналитической новости. Основные выводы, цифры и тренды, которые будут полезны читателю и помогут быстро понять суть материала.',
    fullDesc:
      'Полное описание новости. Пример текста, дающий пользователю понимание содержания карточки. ТдотШТДОЛТЩДШАТМШЩЫАТЩМШЫАДШМТДАТМЛДАТВДЛМТАВДМТАОДТМАВ.',
    sector: 'Компания',
    category: 'pressReleases',
  },
  {
    id: 40,
    images: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6mVgKSQN4Eu1MrRdvV1InPy9XPiD719LSXQ&s',
    ],
    date: '04.09.25',
    title: 'Заголовок новости 6 — корпоративные достижения',
    description:
      'Краткое описание аналитической новости. Основные выводы, цифры и тренды, которые будут полезны читателю и помогут быстро понять суть материала.',
    fullDesc:
      'Полное описание новости. Пример текста, дающий пользователю понимание содержания карточки. ТдотШТДОЛТЩДШАТМШЩЫАТЩМШЫАДШМТДАТМЛДАТВДЛМТАВДМТАОДТМАВ.',
    sector: 'Компания',
    category: 'pressReleases',
  },
];

export const AcceleratorSliderImg = [
  'https://endowmentsinvestingchallenge.com/wp-content/uploads/2025/10/RFP-image-960x660-1.jpg',
  'https://d3vdhmy3teu986.cloudfront.net/strapi/wesley_tingey_sn_NHKZ_m_Gf_E_unsplash_1_f9ea924b14.webp',
  'https://news.store.rambler.ru/img/2e457dd8b8f3f02e9961a4c5aafa27c6?img-format=auto&img-1-resize=height:700,fit:max',
  'https://endowmentsinvestingchallenge.com/wp-content/uploads/2025/10/RFP-image-960x660-1.jpg',
  'https://d3vdhmy3teu986.cloudfront.net/strapi/wesley_tingey_sn_NHKZ_m_Gf_E_unsplash_1_f9ea924b14.webp',
  'https://news.store.rambler.ru/img/2e457dd8b8f3f02e9961a4c5aafa27c6?img-format=auto&img-1-resize=height:700,fit:max',
  'https://endowmentsinvestingchallenge.com/wp-content/uploads/2025/10/RFP-image-960x660-1.jpg',
  'https://d3vdhmy3teu986.cloudfront.net/strapi/wesley_tingey_sn_NHKZ_m_Gf_E_unsplash_1_f9ea924b14.webp',
  'https://news.store.rambler.ru/img/2e457dd8b8f3f02e9961a4c5aafa27c6?img-format=auto&img-1-resize=height:700,fit:max',
  'https://endowmentsinvestingchallenge.com/wp-content/uploads/2025/10/RFP-image-960x660-1.jpg',
  'https://d3vdhmy3teu986.cloudfront.net/strapi/wesley_tingey_sn_NHKZ_m_Gf_E_unsplash_1_f9ea924b14.webp',
  'https://news.store.rambler.ru/img/2e457dd8b8f3f02e9961a4c5aafa27c6?img-format=auto&img-1-resize=height:700,fit:max',
  'https://endowmentsinvestingchallenge.com/wp-content/uploads/2025/10/RFP-image-960x660-1.jpg',
  'https://d3vdhmy3teu986.cloudfront.net/strapi/wesley_tingey_sn_NHKZ_m_Gf_E_unsplash_1_f9ea924b14.webp',
  'https://news.store.rambler.ru/img/2e457dd8b8f3f02e9961a4c5aafa27c6?img-format=auto&img-1-resize=height:700,fit:max',
];

export const footerInfoIcons = [
  { Icon: IconCall, text: '+996 550 718 123' },
  { Icon: IconMail, text: 'kyrgyzexport@gmail.com' },
  { Icon: IconLocation, text: 'Открыть карту в 2ГИС' },
];

export const socialLinks = [
  { href: 'https://www.instagram.com/cristiano/', Icon: IconInstagram },
  { href: 'https://www.instagram.com/cristiano/', Icon: IconTelegram },
  { href: 'https://www.instagram.com/cristiano/', Icon: IconYoutube },
];

export const headerMenu = [
  {
    id: 1,
    element: 'Сертификация',
    path: '/certification',
  },
  {
    id: 2,
    element: 'Шаги к экспорту',
    path: '/stepsToExport',
  },
  {
    id: 3,
    element: 'Финансовые инструменты',
    path: '/financialTools',
  },
  {
    id: 4,
    element: 'Экспортный акселератор',
    path: '/exportAccelerator',
  },
  {
    id: 5,
    element: 'Помощь экспортерам',
    path: '/assistForHelpers',
  },
];

export const ExhibitionsFilters = [
  { key: 'exhibition', label: 'Выставки' },
  { key: 'trade-mission', label: 'Торговые миссии' },
] as const;

//Fix me удалить когда бэк подтянется
export const events: IEventItem[] = [
  {
    id: 1,
    imageUrl: '',
    date: '09.09.25',
    title: 'Заголовок мероприятия и выставки (до 120 символов)',
    duration: '07.07.2025 - 09.07.2025',
    location: 'Город 7, Страна 0 Город 7, Страна 0',
    organizer: 'Организатор мероприятия 7 (до 150 символов)',
    description:
      'Краткое описание новости (до 200 символов). Пример текста, дающий пользователю понимание содержания карточки.',
    sector: 'Сектор',
    category: 'exhibition',
  },
  {
    id: 2,
    imageUrl: '',
    date: '22.04.2025',
    title: 'Торговая миссия в ОАЭ',
    duration: '5 дней',
    location: 'Дубай',
    organizer: 'Минпромторг',
    description: 'Бизнес-встречи и визиты на предприятия.',
    sector: 'Экспорт',
    category: 'trade-mission',
  },
  {
    id: 3,
    imageUrl: '',
    date: '22.04.2025',
    title: 'Торговая миссия в ОАЭ',
    duration: '5 дней',
    location: 'Дубай',
    organizer: 'Минпромторг',
    description: 'Бизнес-встречи и визиты на предприятия.',
    sector: 'Экспорт',
    category: 'trade-mission',
  },
  {
    id: 4,
    imageUrl: '',
    date: '22.04.2025',
    title: 'Торговая миссия в ОАЭ',
    duration: '5 дней',
    location: 'Дубай',
    organizer: 'Минпромторг',
    description: 'Бизнес-встречи и визиты на предприятия.',
    sector: 'Экспорт',
    category: 'trade-mission',
  },
  {
    id: 5,
    imageUrl: '',
    date: '22.04.2025',
    title: 'Торговая миссия в ОАЭ',
    duration: '5 дней',
    location: 'Дубай',
    organizer: 'Минпромторг',
    description: 'Бизнес-встречи и визиты на предприятия.',
    sector: 'Экспорт',
    category: 'trade-mission',
  },
  {
    id: 6,
    imageUrl: '',
    date: '22.04.2025',
    title: 'Торговая миссия в ОАЭ',
    duration: '5 дней',
    location: 'Дубай',
    organizer: 'Минпромторг',
    description: 'Бизнес-встречи и визиты на предприятия.',
    sector: 'Экспорт',
    category: 'trade-mission',
  },
  {
    id: 7,
    imageUrl: '',
    date: '22.04.2025',
    title: 'Торговая миссия в ОАЭ',
    duration: '5 дней',
    location: 'Дубай',
    organizer: 'Минпромторг',
    description: 'Бизнес-встречи и визиты на предприятия.',
    sector: 'Экспорт',
    category: 'trade-mission',
  },
  {
    id: 8,
    imageUrl: '',
    date: '22.04.2025',
    title: 'Торговая миссия в ОАЭ',
    duration: '5 дней',
    location: 'Дубай',
    organizer: 'Минпромторг',
    description: 'Бизнес-встречи и визиты на предприятия.',
    sector: 'Экспорт',
    category: 'trade-mission',
  },
  {
    id: 9,
    imageUrl: '',
    date: '22.04.2025',
    title: 'Торговая миссия в ОАЭ',
    duration: '5 дней',
    location: 'Дубай',
    organizer: 'Минпромторг',
    description: 'Бизнес-встречи и визиты на предприятия.',
    sector: 'Экспорт',
    category: 'trade-mission',
  },
  {
    id: 10,
    imageUrl: '',
    date: '22.04.2025',
    title: 'Торговая миссия в ОАЭ',
    duration: '5 дней',
    location: 'Дубай',
    organizer: 'Минпромторг',
    description: 'Бизнес-встречи и визиты на предприятия.',
    sector: 'Экспорт',
    category: 'trade-mission',
  },
  {
    id: 11,
    imageUrl: '',
    date: '22.04.2025',
    title: 'Торговая миссия в ОАЭ',
    duration: '5 дней',
    location: 'Дубай',
    organizer: 'Минпромторг',
    description: 'Бизнес-встречи и визиты на предприятия.',
    sector: 'Экспорт',
    category: 'trade-mission',
  },
  {
    id: 12,
    imageUrl: '',
    date: '22.04.2025',
    title: 'Торговая миссия в ОАЭ',
    duration: '5 дней',
    location: 'Дубай',
    organizer: 'Минпромторг',
    description: 'Бизнес-встречи и визиты на предприятия.',
    sector: 'Экспорт',
    category: 'trade-mission',
  },
  {
    id: 13,
    imageUrl: '',
    date: '22.04.2025',
    title: 'Торговая миссия в ОАЭ',
    duration: '5 дней',
    location: 'Дубай',
    organizer: 'Минпромторг',
    description: 'Бизнес-встречи и визиты на предприятия.',
    sector: 'Экспорт',
    category: 'trade-mission',
  },
  {
    id: 14,
    imageUrl: '',
    date: '22.04.2025',
    title: 'Торговая миссия в ОАЭ',
    duration: '5 дней',
    location: 'Дубай',
    organizer: 'Минпромторг',
    description: 'Бизнес-встречи и визиты на предприятия.',
    sector: 'Экспорт',
    category: 'trade-mission',
  },
  {
    id: 15,
    imageUrl: '',
    date: '22.04.2025',
    title: 'Торговая миссия в ОАЭ',
    duration: '5 дней',
    location: 'Дубай',
    organizer: 'Минпромторг',
    description: 'Бизнес-встречи и визиты на предприятия.',
    sector: 'Экспорт',
    category: 'trade-mission',
  },
  {
    id: 16,
    imageUrl: '',
    date: '22.04.2025',
    title: 'Торговая миссия в ОАЭ',
    duration: '5 дней',
    location: 'Дубай',
    organizer: 'Минпромторг',
    description: 'Бизнес-встречи и визиты на предприятия.',
    sector: 'Экспорт',
    category: 'trade-mission',
  },
  {
    id: 17,
    imageUrl: '',
    date: '22.04.2025',
    title: 'Торговая миссия в ОАЭ',
    duration: '5 дней',
    location: 'Дубай',
    organizer: 'Минпромторг',
    description: 'Бизнес-встречи и визиты на предприятия.',
    sector: 'Экспорт',
    category: 'trade-mission',
  },
  {
    id: 18,
    imageUrl: '',
    date: '22.04.2025',
    title: 'Торговая миссия в ОАЭ',
    duration: '5 дней',
    location: 'Дубай',
    organizer: 'Минпромторг',
    description: 'Бизнес-встречи и визиты на предприятия.',
    sector: 'Экспорт',
    category: 'trade-mission',
  },
  {
    id: 19,
    imageUrl: '',
    date: '22.04.2025',
    title: 'Торговая миссия в ОАЭ',
    duration: '5 дней',
    location: 'Дубай',
    organizer: 'Минпромторг',
    description: 'Бизнес-встречи и визиты на предприятия.',
    sector: 'Экспорт',
    category: 'trade-mission',
  },
  {
    id: 20,
    imageUrl: '',
    date: '22.04.2025',
    title: 'Торговая миссия в ОАЭ',
    duration: '5 дней',
    location: 'Дубай',
    organizer: 'Минпромторг',
    description: 'Бизнес-встречи и визиты на предприятия.',
    sector: 'Экспорт',
    category: 'trade-mission',
  },
  {
    id: 21,
    imageUrl: '',
    date: '09.09.25',
    title: 'Заголовок мероприятия и выставки (до 120 символов)',
    duration: '07.07.2025 - 09.07.2025',
    location: 'Город 7, Страна 0 Город 7, Страна 0',
    organizer: 'Организатор мероприятия 7 (до 150 символов)',
    description:
      'Краткое описание новости (до 200 символов). Пример текста, дающий пользователю понимание содержания карточки.',
    sector: 'Сектор',
    category: 'exhibition',
  },
  {
    id: 22,
    imageUrl: '',
    date: '09.09.25',
    title: 'Заголовок мероприятия и выставки (до 120 символов)',
    duration: '07.07.2025 - 09.07.2025',
    location: 'Город 7, Страна 0 Город 7, Страна 0',
    organizer: 'Организатор мероприятия 7 (до 150 символов)',
    description:
      'Краткое описание новости (до 200 символов). Пример текста, дающий пользователю понимание содержания карточки.',
    sector: 'Сектор',
    category: 'exhibition',
  },
  {
    id: 23,
    imageUrl: '',
    date: '09.09.25',
    title: 'Заголовок мероприятия и выставки (до 120 символов)',
    duration: '07.07.2025 - 09.07.2025',
    location: 'Город 7, Страна 0 Город 7, Страна 0',
    organizer: 'Организатор мероприятия 7 (до 150 символов)',
    description:
      'Краткое описание новости (до 200 символов). Пример текста, дающий пользователю понимание содержания карточки.',
    sector: 'Сектор',
    category: 'exhibition',
  },
  {
    id: 24,
    imageUrl: '',
    date: '09.09.25',
    title: 'Заголовок мероприятия и выставки (до 120 символов)',
    duration: '07.07.2025 - 09.07.2025',
    location: 'Город 7, Страна 0 Город 7, Страна 0',
    organizer: 'Организатор мероприятия 7 (до 150 символов)',
    description:
      'Краткое описание новости (до 200 символов). Пример текста, дающий пользователю понимание содержания карточки.',
    sector: 'Сектор',
    category: 'exhibition',
  },
  {
    id: 25,
    imageUrl: '',
    date: '09.09.25',
    title: 'Заголовок мероприятия и выставки (до 120 символов)',
    duration: '07.07.2025 - 09.07.2025',
    location: 'Город 7, Страна 0 Город 7, Страна 0',
    organizer: 'Организатор мероприятия 7 (до 150 символов)',
    description:
      'Краткое описание новости (до 200 символов). Пример текста, дающий пользователю понимание содержания карточки.',
    sector: 'Сектор',
    category: 'exhibition',
  },
  {
    id: 26,
    imageUrl: '',
    date: '09.09.25',
    title: 'Заголовок мероприятия и выставки (до 120 символов)',
    duration: '07.07.2025 - 09.07.2025',
    location: 'Город 7, Страна 0 Город 7, Страна 0',
    organizer: 'Организатор мероприятия 7 (до 150 символов)',
    description:
      'Краткое описание новости (до 200 символов). Пример текста, дающий пользователю понимание содержания карточки.',
    sector: 'Сектор',
    category: 'exhibition',
  },
  {
    id: 27,
    imageUrl: '',
    date: '09.09.25',
    title: 'Заголовок мероприятия и выставки (до 120 символов)',
    duration: '07.07.2025 - 09.07.2025',
    location: 'Город 7, Страна 0 Город 7, Страна 0',
    organizer: 'Организатор мероприятия 7 (до 150 символов)',
    description:
      'Краткое описание новости (до 200 символов). Пример текста, дающий пользователю понимание содержания карточки.',
    sector: 'Сектор',
    category: 'exhibition',
  },
  {
    id: 28,
    imageUrl: '',
    date: '09.09.25',
    title: 'Заголовок мероприятия и выставки (до 120 символов)',
    duration: '07.07.2025 - 09.07.2025',
    location: 'Город 7, Страна 0 Город 7, Страна 0',
    organizer: 'Организатор мероприятия 7 (до 150 символов)',
    description:
      'Краткое описание новости (до 200 символов). Пример текста, дающий пользователю понимание содержания карточки.',
    sector: 'Сектор',
    category: 'exhibition',
  },
  {
    id: 29,
    imageUrl: '',
    date: '09.09.25',
    title: 'Заголовок мероприятия и выставки (до 120 символов)',
    duration: '07.07.2025 - 09.07.2025',
    location: 'Город 7, Страна 0 Город 7, Страна 0',
    organizer: 'Организатор мероприятия 7 (до 150 символов)',
    description:
      'Краткое описание новости (до 200 символов). Пример текста, дающий пользователю понимание содержания карточки.',
    sector: 'Сектор',
    category: 'exhibition',
  },
];

//Fix me удалить когда бэк подтянется
export const images = [
  'https://i.pinimg.com/736x/fc/c7/f3/fcc7f377a598810f1f38105a0cb077f5.jpg',
  'https://i.pinimg.com/736x/fc/c7/f3/fcc7f377a598810f1f38105a0cb077f5.jpg',
  'https://i.pinimg.com/736x/fc/c7/f3/fcc7f377a598810f1f38105a0cb077f5.jpg',
  'https://i.pinimg.com/736x/fc/c7/f3/fcc7f377a598810f1f38105a0cb077f5.jpg',
  'https://i.pinimg.com/736x/fc/c7/f3/fcc7f377a598810f1f38105a0cb077f5.jpg',
];

export const linksBlockLinks = [
  { label: 'Гиперссылка', url: 'https://www.instagram.com/cristiano/' },
  { label: 'Гиперссылка', url: 'https://x.com/Cristiano' },
  { label: 'Гиперссылка', url: 'https://www.youtube.com/@cristiano' },
];

export const FILTERS: FilterConfig[] = [
  {
    label: 'Сектор',
    key: 'sector',
    options: [
      { label: 'Сектор 1', value: '1' },
      { label: 'Сектор 2', value: '2' },
      { label: 'Сектор 3', value: '3' },
    ],
  },
  {
    label: 'Страна',
    key: 'country',
    options: [
      { label: 'Кыргызстан', value: '1' },
      { label: 'Россия', value: '2' },
      { label: 'Таджикистан', value: '3' },
    ],
  },
  {
    label: 'Статус',
    key: 'status',
    options: [
      { label: 'Сбор заявок', value: 'collect' },
      { label: 'Прошедшее', value: 'past' },
      { label: 'Запланированное', value: 'planned' },
    ],
  },
  {
    label: 'Месяц',
    key: 'month',
    options: [
      { label: 'Январь', value: 'jan' },
      { label: 'Февраль', value: 'feb' },
      { label: 'Март', value: 'mar' },
      { label: 'Апрель', value: 'apr' },
      { label: 'Май', value: 'may' },
      { label: 'Инюнь', value: 'jun' },
      { label: 'Июль', value: 'jul' },
      { label: 'Август', value: 'aug' },
      { label: 'Сентябрь', value: 'sep' },
      { label: 'Октябрь', value: 'oct' },
      { label: 'Ноябрь', value: 'nov' },
      { label: 'Декабрь', value: 'dec' },
    ],
  },
];

// Фильтры для страницы Академия Экспорта
export const ACADEMY_FILTERS: FilterConfig[] = [
  {
    label: 'Страна',
    key: 'academyCountry',
    options: [
      { label: 'Кыргызстан', value: 'kyrgyzstan' },
      { label: 'Россия', value: 'russia' },
      { label: 'Казахстан', value: 'kazakhstan' },
      { label: 'Узбекистан', value: 'uzbekistan' },
      { label: 'Китай', value: 'china' },
      { label: 'Турция', value: 'turkey' },
      { label: 'ОАЭ', value: 'uae' },
      { label: 'Европа', value: 'europe' },
    ],
  },
  {
    label: 'Продукт',
    key: 'product',
    options: [
      { label: 'Сельхозпродукция', value: 'agriculture' },
      { label: 'Текстиль и одежда', value: 'textile' },
      { label: 'Продукция питания', value: 'food' },
      { label: 'Ремесленные изделия', value: 'handicraft' },
      { label: 'Минералы и сырье', value: 'minerals' },
      { label: 'Электроника', value: 'electronics' },
      { label: 'Мебель', value: 'furniture' },
      { label: 'Косметика', value: 'cosmetics' },
    ],
  },
  {
    label: 'Год',
    key: 'year',
    options: [
      { label: '2024', value: '2024' },
      { label: '2023', value: '2023' },
      { label: '2022', value: '2022' },
      { label: '2021', value: '2021' },
      { label: '2020', value: '2020' },
      { label: '2019', value: '2019' },
    ],
  },
];

//Fix me удалить когда бэк подтянется
export const helpTradeHouses = [
  {
    id: 1,
    imageUrl: '/path/to/trade-house-image.jpg',
    imageAlt: 'Торговый дом экспорта',
    title: 'Поддержка экспортеров в выходе на рынки стран Азии',
    description:
      'Программа помощи экспортёрам, направленная на продвижение продукции на рынках стран Азии. Включает консультации, поиск партнёров и сопровождение сделок.',
    onLearnMoreClick: () => {
      // console.log('Подробнее: Азия')
    },
  },
  {
    id: 2,
    imageUrl: '/path/to/trade-house-image.jpg',
    imageAlt: 'Торговый дом экспорта',
    title: 'Торговые дома России: новые возможности для бизнеса',
    description:
      'Информационная поддержка и практическая помощь компаниям, заинтересованным в развитии экспортных поставок через сеть российских торговых домов.',
    onLearnMoreClick: () => {
      // console.log('Подробнее: Торговые дома')
    },
  },
  {
    id: 3,
    imageUrl: '/path/to/trade-house-image.jpg',
    imageAlt: 'Торговый дом экспорта',
    title: 'Экспортная поддержка малого и среднего бизнеса',
    description:
      'Комплекс мер для МСП, включая аналитические отчёты по рынкам, юридическое сопровождение и помощь в поиске зарубежных покупателей.',
    onLearnMoreClick: () => {
      // console.log('Подробнее: МСП')
    },
  },
  {
    id: 4,
    imageUrl: '/path/to/trade-house-image.jpg',
    imageAlt: 'Торговый дом экспорта',
    title: 'Продвижение российской продукции за рубежом',
    description:
      'Поддержка производителей при выходе на международные рынки: маркетинговые исследования, участие в выставках и торговых миссиях.',
    onLearnMoreClick: () => {
      // console.log('Подробнее: Продвижение')
    },
  },
  {
    id: 5,
    imageUrl: '/path/to/trade-house-image.jpg',
    imageAlt: 'Торговый дом экспорта',
    title: 'Консультации по экспортному законодательству',
    description:
      'Экспертные консультации по вопросам внешнеэкономической деятельности, таможенного оформления и международных контрактов.',
    onLearnMoreClick: () => {
      // console.log('Подробнее: Консультации')
    },
  },
  {
    id: 6,
    imageUrl: '/path/to/trade-house-image.jpg',
    imageAlt: 'Торговый дом экспорта',
    title: 'Поиск зарубежных партнёров и дистрибьюторов',
    description:
      'Помощь в установлении деловых контактов с иностранными партнёрами и дистрибьюторами для расширения экспортных поставок.',
    onLearnMoreClick: () => {
      // console.log('Подробнее: Партнёры')
    },
  },
  {
    id: 7,
    imageUrl: '/path/to/trade-house-image.jpg',
    imageAlt: 'Торговый дом экспорта',
    title: 'Поддержка экспорта в страны Ближнего Востока',
    description:
      'Сопровождение компаний при выходе на рынки стран Ближнего Востока, включая анализ спроса и адаптацию продукции.',
    onLearnMoreClick: () => {
      // console.log('Подробнее: Ближний Восток')
    },
  },
  {
    id: 8,
    imageUrl: '/path/to/trade-house-image.jpg',
    imageAlt: 'Торговый дом экспорта',
    title: 'Обучающие программы для экспортёров',
    description:
      'Серия обучающих программ и вебинаров для компаний, планирующих начать или масштабировать экспортную деятельность.',
    onLearnMoreClick: () => {
      // console.log('Подробнее: Обучение')
    },
  },
  {
    id: 9,
    imageUrl: '/path/to/trade-house-image.jpg',
    imageAlt: 'Торговый дом экспорта',
    title: 'Аналитика и исследования зарубежных рынков',
    description:
      'Доступ к аналитическим материалам и исследованиям зарубежных рынков для принятия обоснованных экспортных решений.',
    onLearnMoreClick: () => {
      // console.log('Подробнее: Аналитика')
    },
  },
  {
    id: 10,
    imageUrl: '/path/to/trade-house-image.jpg',
    imageAlt: 'Торговый дом экспорта',
    title: 'Индивидуальное сопровождение экспортных проектов',
    description:
      'Персональное сопровождение экспортных проектов на всех этапах — от подготовки до выхода на зарубежные рынки.',
    onLearnMoreClick: () => {
      // console.log('Подробнее: Сопровождение')
    },
  },
];

export const DataHeroBlock: Record<string, IHeroBlockData> = {
  helpForExp: {
    image: {
      src: 'https://expertcc.ru/upload/iblock/ee7/vryxmq0vzn8d4lt8jt22kxlljezl8q8z.jpg',
      alt: 'Export hero image',
    },
    title: 'Помощь экспортерам',
    description:
      'Центр «Кыргыз Экспорт» предоставляет широкий спектр услуг для поддержки предпринимателей на международных рынках.',
  },

  exhibitions: {
    image: {
      src: 'https://economist.kg/content/images/2025/11/shutterstock_160448204_1-1.jpg',
      alt: 'Kyrgiz export heroblock image',
    },
    title: 'Список выставок и торговых миссий',
    description:
      'Фильтруйте мероприятия по стране, сектору и месяцу, чтобы узнать о выставках и торговых миссиях.',
  },

  news: {
    image: {
      src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgr4DFPJ1KYaia1wojsoc1nFUbmqxVjz61Gw&s',
      alt: 'News company image',
    },
    title: 'Новости и события',
    description:
      'Здесь вы найдёте последние анонсы, отчёты и официальные пресс-релизы организации. Краткое описание страницы до 250 символов — ёмко и по делу.',
  },

  exportAccelerator: {
    image: {
      src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_lIn6oghqEpf-cpIe-Unymni4AafgspbLNQ&s',
      alt: 'Export Accelerator image',
    },
    title: 'Экспортный акселератор',
    description:
      'Интенсивная программа для малого и среднего бизнеса: аудит продукта, упаковки и логистики; обучение требованиям рынков ЕС, СНГ и Азии; подключение к поставщикам и маркетплейсам. Поддержка на каждом шаге — от подготовки документов до первых продаж.',
  },

  about: {
    image: {
      src: AboutBackgroundImage,
      alt: 'About us image',
    },
    title: 'О центре',
    description:
      'Мы помогаем бизнесу выходить на международные рынки, продвигая кыргызскую продукцию за рубеж.',
  },

  academy: {
    image: {
      src: AcademyHeroBackground,
      alt: 'Академия экспорта',
    },
    title: 'Академия экспорта',
    description:
      'Центр «Кыргыз Экспорт» предоставляет широкий спектр услуг для поддержки предпринимателей на международных рынках. Мы сопровождаем компании на всех этапах экспортной деятельности: от консультаций и обучения до сертификации продукции и поиска зарубежных партнёров.',
  },

  analytics: {
    image: {
      src: AnalyticsHeroBackground,
      alt: 'Аналитика',
    },
    title: 'Аналитика',
    description: `Доступ к актуальной информации о зарубежных рынках, торговых барьерах и возможностях
            экспорта. Мы предоставляем аналитические материалы, которые помогают компаниям принимать
            стратегические решения и расширять своё присутствие на международных рынках.`,
  },

  certification: {
    image: {
      src: CertificationHeroBackground,
      alt: 'Сертификация',
    },
    title: 'Сертификация',
    description: `Помогаем экспортёрам получить международные сертификаты качества для выхода на новые
            рынки. Сертификация открывает путь к доверию покупателей и международному
            сотрудничеству.`,
  },

  exhibition: {
    image: {
      src: 'https://economist.kg/content/images/2025/11/shutterstock_160448204_1-1.jpg',
      alt: 'exhibition',
    },
    title: 'Список выставок и торговых миссий',
    description: `Фильтруйте мероприятия по стране, сектору и месяцу, чтобы узнать о выставках и
              торговых миссиях.`,
  },

  exportCaravan: {
    image: {
      src: ExportCaravanHeroBackground,
      alt: 'Export Caravan',
    },
    title: 'Export Caravan',
    description: `Центр «Кыргыз Экспорт» предоставляет широкий спектр услуг для поддержки предпринимателей
            на международных рынках. Мы сопровождаем компании на всех этапах экспортной
            деятельности: от консультаций и обучения до сертификации продукции и поиска зарубежных
            партнёров.`,
  },

  financialTools: {
    image: {
      src: FinancialToolsHeroBackground,
      alt: 'Финансовые инструменты экспортерам',
    },
    title: 'Финансовые инструменты экспортерам',
    description: `Справочник по кредитам, гарантиям, страхованию и программам поддержки — собранные файлы,
            ролики и последние новости в одном месте.`,
  },

  partners: {
    image: {
      src: PartnersHeroBackground,
      alt: 'Партнеры',
    },
    title: 'Партнеры',
    description: `Центр «Кыргыз Экспорт» предоставляет широкий спектр услуг для поддержки предпринимателейна международных рынках. Мы сопровождаем компании на всех этапах экспортной деятельности: от консультаций и обучения до сертификации продукции и поиска зарубежных партнёров.`,
  },

  rex: {
    image: {
      src: RexHeroBachground,
      alt: 'REX',
    },
    title: 'REX',
    description: `Центр «Кыргыз Экспорт» предоставляет широкий спектр услуг для поддержки предпринимателей на международных рынках. Мы сопровождаем компании на всех этапах экспортной деятельности: от консультаций и обучения до сертификации продукции и поиска зарубежных партнёров.`,
  },

  services: {
    image: {
      src: ServicesHeroBackground,
      alt: 'Услуги центра',
    },
    title: 'Услуги центра',
    description: `Полный спектр решений для развития бизнеса за рубежом: сопровождение сделок, логистика и таможня.`,
  },

  statistics: {
    image: {
      src: StatisticsBackground,
      alt: 'Статистика',
    },
    title: 'Статистика',
    description: `Статистика — это наука, которая изучает разные явления и процессы с помощью чисел. Она
            собирает данные, анализирует их и делает выводы о том, как что-то меняется или
            развивается со временем. Статистика помогает понять реальную картину происходящего и
            принимать решения, основанные на фактах, а не на догадках.`,
  },

  steps: {
    image: {
      src: StepsHeroBackground,
      alt: 'Шаги к экспорту',
    },
    title: 'Шаги к экспорту',
    description: `Упростите экспортные процессы с помощью нашего полного руководства и аналитических инструментов. Откройте новые горизонты для вашего бизнеса.`,
  },

  trade: {
    image: {
      src: TradeHousesBackground,
      alt: 'Торговые дома и представительства',
    },
    title: 'Торговые дома и представительства',
    description: `Каталог крупных торговых домов и их представительств — удобно, красиво и с необычными
            формами. Нажмите на карточку, чтобы узнать больше о каждом представителе.`,
  },

  vendors: {
    image: {
      src: VendorsHeroBackground,
      alt: 'Поставщики услуг',
    },
    title: 'Поставщики услуг',
    description: `Центр «Кыргыз Экспорт» предоставляет широкий спектр услуг для поддержки предпринимателей на международных рынках. Мы сопровождаем компании на всех этапах экспортной деятельности: от консультаций и обучения до сертификации продукции и поиска зарубежных партнёров.`,
  },
};

export const linksBlockLinksAccelerator = [
  { label: 'Гиперссылка', url: 'https://www.instagram.com/cristiano/' },
  { label: 'Гиперссылка', url: 'https://x.com/Cristiano' },
  { label: 'Гиперссылка', url: 'https://www.youtube.com/@cristiano' },
];

export const exportAcceleratorTextData = {
  exportAcceleratorTitle: 'Экспортный акселератор',
  exportAcceleratorDesc: `
Экспортный акселератор — это программа, которая помогает компаниям развивать и расширять свой бизнес за рубежом. 
Основная цель акселератора — поддержать экспортёров на всех этапах выхода на международный рынок: от анализа возможностей и подготовки стратегии до поиска партнёров и увеличения объёмов продаж.
Участие в экспортном акселераторе даёт компаниям доступ к обучению, консультациям и профессиональной поддержке. Эксперты помогают предприятиям изучить требования зарубежных рынков, правильно оформить документы, рассчитать стоимость поставок и понять, какие стандарты качества нужно соблюдать. Кроме того, программы акселерации часто включают помощь в сертификации продукции и адаптации бренда под нужды иностранных потребителей.
Одним из главных преимуществ экспортного акселератора является возможность установить прямые контакты с потенциальными партнёрами, дистрибьюторами и инвесторами. Компании получают шанс участвовать в международных выставках, деловых форумах и бизнес-миссиях, где они могут представить свои товары и заключить реальные контракты.
Также акселератор помогает снизить риски, связанные с экспортом. Например, участники получают информацию о доступных финансовых инструментах — таких как экспортное кредитование, страхование и факторинг. Это делает выход на внешний рынок безопаснее и стабильнее.
В некоторых странах экспортные акселераторы работают при поддержке государства или торгово-промышленных палат. Это позволяет компаниям получать услуги бесплатно или на льготных условиях. Такие программы особенно полезны для малого и среднего бизнеса, у которого недостаточно опыта и ресурсов для самостоятельного выхода на международный уровень.`,
};

export const secondHeaderMenu = [
  {
    id: 1,
    element: 'О центре',
    path: '/about',
  },
  {
    id: 2,
    element: 'Новости и события',
    path: '/news',
  },
  {
    id: 3,
    element: 'REX',
    path: '/rex',
  },
  {
    id: 4,
    element: 'Export Caravan',
    path: '/exportCaravan',
  },
  {
    id: 5,
    element: 'Торговые дома и представительства',
    path: '/tradeHouses',
  },
  {
    id: 6,
    element: 'Поставщики услуг',
    path: '/vendors',
  },
  {
    id: 7,
    element: 'Партнёры',
    path: '/partners',
  },
  {
    id: 8,
    element: 'Контакты',
    path: '/#footer',
  },
];
