import { IconCall, IconInstagram, IconLocation, IconMail, IconTelegram, IconYoutube } from '@shared/assets/icons'

export const paths = {
    main: '/',
    about: '/about',
    home: '/home',
    listExhibitions: '/exhibitions'
}

export const namesMap: Record<string, string> = {
  '': 'Главная',
  about: 'О нас',
  home: 'Домой',
  exhibitions: 'Список выставок и торговых миссий'
}

export const languages = [
  { id: 'ru', label: 'RUS' },
  { id: 'ky', label: 'KY' },
  { id: 'en', label: 'EN' },
]

export const headerNav = [
  {label: 'Аналитика', path: paths.about},
  {label: 'Ближайшие выставки и мероприятия', path: paths.about},
  {label: 'Академия экспорта', path: paths.about},
]

export const footerNav = [
  {
    links:[
      {label: 'О центре', path: paths.about},
      {label: 'Услуги', path: paths.about},
      {label: 'Полезные материалы', path: paths.about}
    ]
  },
  {
    links:[
      {label: 'Шаги к экспорту', path: paths.about},
      {label: 'Финансовые инструменты экспортерам', path: paths.about},
      {label: 'Экспортный акселератор', path: paths.about},
    ]
  },
  {
    links:[
      {label: 'Торговые дома и представительства', path: paths.about},
      {label: 'Ближайшие выставки и мероприятия', path: paths.about},
      {label: 'Новости и события', path: paths.about},
    ]
  },
  {
    links:[
      {label: 'Академия экспорта', path: paths.about},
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
    path: '/home'
  }
]

export const secondHeaderMenu = [
    {
      id: 1,
      element: 'О центре',
      path: '/home'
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
      path: '/home'
    },
    {
      id: 5,
      element: 'Торговые дома и представительства',
      path: '/home'
    },
    {
      id: 6,
      element: 'Поставщики услуг',
      path: '/home'
    },
    {
      id: 7,
      element: 'Партнёры',
      path: '/home'
    },
    {
      id: 8,
      element: 'Контакты',
      path: '/home'
    },
  ]