import { IEventItem } from '@modules/exhibitions-block/components/exhibitions-list/types/types'
import { IconCall, IconInstagram, IconLocation, IconMail, IconTelegram, IconYoutube } from '@shared/assets/icons'
import { FilterConfig } from '@shared/ui/filter-bar/types/types'

export const paths = {
    main: '/',
    error: '/error',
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
    staffDetails: '/staffDetails',
    certification: '/certification',
    partners: '/partners'
}

export const namesMap: Record<string, string> = {
  '': 'Главная',
  error: 'Страница не найдена',
  loading: 'Загрузка...',
  about: 'О центре',
  home: 'Домой',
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
  partners: 'Партнеры'
}

export const languages = [
  { id: 'ru', label: 'RUS' },
  { id: 'ky', label: 'KY' },
  { id: 'en', label: 'EN' },
]

export const headerNav = [
  {label: 'Аналитика', path: paths.analytics},
  {label: 'Ближайшие выставки и мероприятия', path: paths.about},
  {label: 'Академия экспорта', path: paths.academy},
]

export const footerNav = [
  {
    links:[
      {label: 'О центре', path: paths.about},
      {label: 'Услуги', path: paths.services},
      {label: 'Полезные материалы', path: paths.listExhibitions}
    ]
  },
  {
    links:[
      {label: 'Шаги к экспорту', path: paths.stepsToExport},
      {label: 'Финансовые инструменты экспортерам', path: paths.financialTools},
      {label: 'Экспортный акселератор', path: paths.about},
    ]
  },
  {
    links:[
      {label: 'Торговые дома и представительства', path: paths.tradeHouses},
      {label: 'Ближайшие выставки и мероприятия', path: paths.about},
      {label: 'Новости и события', path: paths.about},
    ]
  },
  {
    links:[
      {label: 'Академия экспорта', path: paths.academy},
      {label: 'Партнеры', path: paths.about},
    ]
  },
]

export const footerInfoIcons = [
  {Icon: IconCall, text: '+996 550 718 123'},
  {Icon: IconMail, text: 'kyrgyzexport@gmail.com'},
  {Icon: IconLocation, text: 'Открыть карту в 2ГИС'}
]

export const socialLinks = [
  {href: 'https://www.instagram.com/cristiano/', Icon: IconInstagram},
  {href: 'https://www.instagram.com/cristiano/', Icon: IconTelegram},
  {href: 'https://www.instagram.com/cristiano/', Icon: IconYoutube},
]

export const headerMenu =[
  {
    id: 1,
    element: 'Сертификация',
    path: '/certification'
  }
]

export const ExhibitionsFilters = [
  { key: 'exhibition', label: 'Выставки' },
  { key: 'trade-mission', label: 'Торговые миссии' },
] as const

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
    description: 'Краткое описание новости (до 200 символов). Пример текста, дающий пользователю понимание содержания карточки.',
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
    description: 'Краткое описание новости (до 200 символов). Пример текста, дающий пользователю понимание содержания карточки.',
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
    description: 'Краткое описание новости (до 200 символов). Пример текста, дающий пользователю понимание содержания карточки.',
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
    description: 'Краткое описание новости (до 200 символов). Пример текста, дающий пользователю понимание содержания карточки.',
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
    description: 'Краткое описание новости (до 200 символов). Пример текста, дающий пользователю понимание содержания карточки.',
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
    description: 'Краткое описание новости (до 200 символов). Пример текста, дающий пользователю понимание содержания карточки.',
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
    description: 'Краткое описание новости (до 200 символов). Пример текста, дающий пользователю понимание содержания карточки.',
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
    description: 'Краткое описание новости (до 200 символов). Пример текста, дающий пользователю понимание содержания карточки.',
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
    description: 'Краткое описание новости (до 200 символов). Пример текста, дающий пользователю понимание содержания карточки.',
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
    description: 'Краткое описание новости (до 200 символов). Пример текста, дающий пользователю понимание содержания карточки.',
    sector: 'Сектор',
    category: 'exhibition',
  },
]

//Fix me удалить когда бэк подтянется
export const images = [
  'https://i.pinimg.com/736x/fc/c7/f3/fcc7f377a598810f1f38105a0cb077f5.jpg',
  'https://i.pinimg.com/736x/fc/c7/f3/fcc7f377a598810f1f38105a0cb077f5.jpg',
  'https://i.pinimg.com/736x/fc/c7/f3/fcc7f377a598810f1f38105a0cb077f5.jpg',
  'https://i.pinimg.com/736x/fc/c7/f3/fcc7f377a598810f1f38105a0cb077f5.jpg',
  'https://i.pinimg.com/736x/fc/c7/f3/fcc7f377a598810f1f38105a0cb077f5.jpg',
]

export const linksBlockLinks = [
  { label: 'Гиперссылка', url: 'https://www.instagram.com/cristiano/' },
  { label: 'Гиперссылка', url: 'https://x.com/Cristiano' },
  { label: 'Гиперссылка', url: 'https://www.youtube.com/@cristiano' },
]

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
]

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
]

export const secondHeaderMenu = [
    {
      id: 1,
      element: 'О центре',
      path: '/about'
    },
    {
      id: 2,
      element: 'Новости и события',
      path: '/home'
    },
    {
      id: 3,
      element: 'REX',
      path: '/home'
    },
    {
      id: 4,
      element: 'Export Caravan',
      path: '/exportCaravan'
    },
    {
      id: 5,
      element: 'Торговые дома и представительства',
      path: '/tradeHouses'
    },
    {
      id: 6,
      element: 'Поставщики услуг',
      path: '/home'
    },
    {
      id: 7,
      element: 'Партнёры',
      path: '/partners'
    },
    {
      id: 8,
      element: 'Контакты',
      path: '/#footer'
    },
  ]