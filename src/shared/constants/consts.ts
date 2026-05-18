import { IHeroBlockData } from '@modules/custom-hero-block/types/types';
import { IconCall, IconLocation, IconMail } from '@shared/assets/icons/Icons';
import { IconInstagram, IconTelegram, IconYoutube } from '@shared/assets/icons/Logos';
import { FilterConfig } from '@shared/ui/filter-bar/types/types';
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
  staff: 'Структура центра',
  '1': 'Руководство и административный отдел',
  '2': 'Отдел по развитию экспорта',
  '3': 'Финансово-экономический отдел',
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

export const languages = [
  { id: 'ru', label: 'RUS' },
  { id: 'ky', label: 'KY' },
  { id: 'en', label: 'EN' },
];

export const headerNav = [
  { key: 'analytics', label: 'header.analytics', path: paths.analytics },
  { key: 'exhibitions', label: 'header.exhibitions', path: paths.listExhibitions },
  { key: 'academy', label: 'header.academy', path: paths.academy },
];

export const headerBurgerNav = [
  { key: 'main', label: 'header.main', path: paths.main },
  { key: 'analytics', label: 'header.analytics', path: paths.analytics },
  { key: 'exhibitions', label: 'header.exhibitions', path: paths.listExhibitions },
  { key: 'academy', label: 'header.academy', path: paths.academy },
];

export const footerNav = [
  {
    links: [
      { label: 'footer.about', path: paths.about },
      { label: 'footer.services', path: paths.services },
      { label: 'footer.usefulMaterials', path: paths.certification },
    ],
  },
  {
    links: [
      { label: 'footer.stepsToExport', path: paths.stepsToExport },
      { label: 'footer.financialToolsForExporters', path: paths.financialTools },
      { label: 'footer.exportAccelerator', path: paths.exportAccelerator },
    ],
  },
  {
    links: [
      { label: 'footer.tradeHouses', path: paths.tradeHouses },
      { label: 'footer.exhibitionsAndEvents', path: paths.listExhibitions },
      { label: 'footer.newsAndEvents', path: paths.news },
    ],
  },
  {
    links: [
      { label: 'footer.academy', path: paths.academy },
      { label: 'footer.partners', path: paths.partners },
    ],
  },
];

export const footerNavAdaptive = [
  {
    links: [
      { label: 'footer.about', path: paths.about },
      { label: 'footer.services', path: paths.services },
      { label: 'footer.usefulMaterials', path: paths.certification },
      { label: 'footer.tradeHouses', path: paths.tradeHouses },
      { label: 'footer.exhibitionsAndEvents', path: paths.listExhibitions },
      { label: 'footer.newsAndEvents', path: paths.news },
    ],
  },
  {
    links: [
      { label: 'footer.stepsToExport', path: paths.stepsToExport },
      { label: 'footer.financialToolsForExporters', path: paths.financialTools },
      { label: 'footer.exportAccelerator', path: paths.exportAccelerator },
      { label: 'footer.tradeHouses', path: paths.tradeHouses },
      { label: 'footer.academy', path: paths.academy },
      { label: 'footer.partners', path: paths.partners },
    ],
  },
];

export const NewsFilters = [
  { key: 'all', label: 'news.all', name: 'news.all' },
  { key: 'announcements', label: 'news.announcements', name: 'news.announcements' },
  { key: 'reports', label: 'news.reports', name: 'news.reports' },
  { key: 'pressReleases', label: 'news.pressReleases', name: 'news.pressReleases' },
] as const;
export type NewsFilterKey = (typeof NewsFilters)[number]['key'];

export const AnalyticsTabs = [
  { key: 'analytics', label: 'Аналитика' },
  { key: 'profiles', label: 'Профили рынков' },
  { key: 'roadmap', label: 'Страновой путеводитель' },
];
export type AnalyticsFilterKey = (typeof AnalyticsTabs)[number]['key'];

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
    element: 'header.certification',
    path: '/certification',
  },
];

export const ExhibitionsFilters = [
  { key: 'exhibition', label: 'exhibitions.exhibition' },
  { key: 'trade-mission', label: 'exhibitions.tradeMission' },
] as const;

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
      { label: 'Июнь', value: 'jun' },
      { label: 'Июль', value: 'jul' },
      { label: 'Август', value: 'aug' },
      { label: 'Сентябрь', value: 'sep' },
      { label: 'Октябрь', value: 'oct' },
      { label: 'Ноябрь', value: 'nov' },
      { label: 'Декабрь', value: 'dec' },
    ],
  },
];

export const ACADEMY_FILTERS: FilterConfig[] = [
  {
    label: 'Страна',
    key: 'academyCountry',
    options: [
      { label: 'Кыргызстан', value: '1' },
      { label: 'Россия', value: '2' },
      { label: 'Таджикистан', value: '3' },
    ],
  },
  {
    label: 'Сектор',
    key: 'academySector',
    options: [
      { label: 'Сектор 1', value: '1' },
      { label: 'Сектор 2', value: '2' },
      { label: 'Сектор 3', value: '3' },
    ],
  },
  {
    label: 'Формат обучения',
    key: 'academyFormat',
    options: [
      { label: 'Онлайн', value: 'online' },
      { label: 'Офлайн', value: 'offline' },
      { label: 'Гибрид', value: 'hybrid' },
    ],
  },
];



export const secondHeaderMenu = [
  {
    id: 1,
    element: 'header.about',
    path: '/about',
  },
  {
    id: 2,
    element: 'header.newsAndEvents',
    path: '/news',
  },
  {
    id: 3,
    element: 'header.rexBrand',
    path: '/rex',
  },
  {
    id: 4,
    element: 'header.caravan',
    path: '/exportCaravan',
  },
  {
    id: 5,
    element: 'header.tradeHouses',
    path: '/tradeHouses',
  },
  {
    id: 6,
    element: 'header.vendors',
    path: '/vendors',
  },
  {
    id: 7,
    element: 'header.partners',
    path: '/partners',
  },
  {
    id: 8,
    element: 'header.contacts',
    path: '/#footer',
  },
];

