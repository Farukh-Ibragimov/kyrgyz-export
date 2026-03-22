export interface StaffMember {
  id: number;
  name: string;
  position: string;
  email: string;
  department: string;
}

const baseLeadershipData = [
  {
    id: 1,
    name: 'Абдраев Нурбек Тилекович',
    position:
      'Должность: Генеральный директор, отвечающий за общее стратегическое руководство Центром и международное сотрудничество.',
    email: 'N.abdraev@export.gov.kg',
    department: 'Руководство и административный отдел',
  },
  {
    id: 2,
    name: 'Абдраев Нурбек Тилекович',
    position:
      'Должность: Генеральный директор, отвечающий за общее стратегическое руководство Центром и международное сотрудничество.',
    email: 'N.abdraev@export.gov.kg',
    department: 'Руководство и административный отдел',
  },
  {
    id: 3,
    name: 'Абдраев Нурбек Тилекович',
    position:
      'Должность: Генеральный директор, отвечающий за общее стратегическое руководство Центром и международное сотрудничество.',
    email: 'N.abdraev@export.gov.kg',
    department: 'Руководство и административный отдел',
  },
];

const baseExportDevelopmentData = [
  {
    id: 1,
    name: 'Абдраев Нурбек Тилекович',
    position:
      'Должность: Генеральный директор, отвечающий за общее стратегическое руководство Центром и международное сотрудничество.',
    email: 'N.abdraev@export.gov.kg',
    department: 'Отдел по развитию экспорта',
  },
  {
    id: 2,
    name: 'Абдраев Нурбек Тилекович',
    position:
      'Должность: Генеральный директор, отвечающий за общее стратегическое руководство Центром и международное сотрудничество.',
    email: 'N.abdraev@export.gov.kg',
    department: 'Отдел по развитию экспорта',
  },
  {
    id: 3,
    name: 'Абдраев Нурбек Тилекович',
    position:
      'Должность: Генеральный директор, отвечающий за общее стратегическое руководство Центром и международное сотрудничество.',
    email: 'N.abdraev@export.gov.kg',
    department: 'Отдел по развитию экспорта',
  },
];

const baseFinancialEconomicData = [
  {
    id: 1,
    name: 'Абдраев Нурбек Тилекович',
    position:
      'Должность: Генеральный директор, отвечающий за общее стратегическое руководство Центром и международное сотрудничество.',
    email: 'N.abdraev@export.gov.kg',
    department: 'Финансово-экономический отдел',
  },
  {
    id: 2,
    name: 'Абдраев Нурбек Тилекович',
    position:
      'Должность: Генеральный директор, отвечающий за общее стратегическое руководство Центром и международное сотрудничество.',
    email: 'N.abdraev@export.gov.kg',
    department: 'Финансово-экономический отдел',
  },
  {
    id: 3,
    name: 'Абдраев Нурбек Тилекович',
    position:
      'Должность: Генеральный директор, отвечающий за общее стратегическое руководство Центром и международное сотрудничество.',
    email: 'N.abdraev@export.gov.kg',
    department: 'Финансово-экономический отдел',
  },
];

const baseMarketingInternationalData = [
  {
    id: 1,
    name: 'Абдраев Нурбек Тилекович',
    position:
      'Должность: Генеральный директор, отвечающий за общее стратегическое руководство Центром и международное сотрудничество.',
    email: 'N.abdraev@export.gov.kg',
    department: 'Отдел маркетинга и международных связей',
  },
  {
    id: 2,
    name: 'Абдраев Нурбек Тилекович',
    position:
      'Должность: Генеральный директор, отвечающий за общее стратегическое руководство Центром и международное сотрудничество.',
    email: 'N.abdraev@export.gov.kg',
    department: 'Отдел маркетинга и международных связей',
  },
  {
    id: 3,
    name: 'Абдраев Нурбек Тилекович',
    position:
      'Должность: Генеральный директор, отвечающий за общее стратегическое руководство Центром и международное сотрудничество.',
    email: 'N.abdraev@export.gov.kg',
    department: 'Отдел маркетинга и международных связей',
  },
];

export const leadershipData = [
  ...baseLeadershipData,
  ...baseLeadershipData.map((item, idx) => ({ ...item, id: idx + 4 })),
  ...baseLeadershipData.map((item, idx) => ({ ...item, id: idx + 7 })),
  ...baseLeadershipData.map((item, idx) => ({ ...item, id: idx + 10 })),
  ...baseLeadershipData.map((item, idx) => ({ ...item, id: idx + 13 })),
  ...baseLeadershipData.map((item, idx) => ({ ...item, id: idx + 16 })),
  ...baseLeadershipData.map((item, idx) => ({ ...item, id: idx + 19 })),
  ...baseLeadershipData.map((item, idx) => ({ ...item, id: idx + 22 })),
  ...baseLeadershipData.map((item, idx) => ({ ...item, id: idx + 25 })),
];

export const exportDevelopmentData = [
  ...baseExportDevelopmentData,
  ...baseExportDevelopmentData.map((item, idx) => ({ ...item, id: idx + 4 })),
  ...baseExportDevelopmentData.map((item, idx) => ({ ...item, id: idx + 7 })),
  ...baseExportDevelopmentData.map((item, idx) => ({ ...item, id: idx + 10 })),
  ...baseExportDevelopmentData.map((item, idx) => ({ ...item, id: idx + 13 })),
  ...baseExportDevelopmentData.map((item, idx) => ({ ...item, id: idx + 16 })),
  ...baseExportDevelopmentData.map((item, idx) => ({ ...item, id: idx + 19 })),
  ...baseExportDevelopmentData.map((item, idx) => ({ ...item, id: idx + 22 })),
  ...baseExportDevelopmentData.map((item, idx) => ({ ...item, id: idx + 25 })),
];

export const financialEconomicData = [
  ...baseFinancialEconomicData,
  ...baseFinancialEconomicData.map((item, idx) => ({ ...item, id: idx + 4 })),
  ...baseFinancialEconomicData.map((item, idx) => ({ ...item, id: idx + 7 })),
  ...baseFinancialEconomicData.map((item, idx) => ({ ...item, id: idx + 10 })),
  ...baseFinancialEconomicData.map((item, idx) => ({ ...item, id: idx + 13 })),
  ...baseFinancialEconomicData.map((item, idx) => ({ ...item, id: idx + 16 })),
  ...baseFinancialEconomicData.map((item, idx) => ({ ...item, id: idx + 19 })),
  ...baseFinancialEconomicData.map((item, idx) => ({ ...item, id: idx + 22 })),
  ...baseFinancialEconomicData.map((item, idx) => ({ ...item, id: idx + 25 })),
];

export const marketingInternationalData = [
  ...baseMarketingInternationalData,
  ...baseMarketingInternationalData.map((item, idx) => ({ ...item, id: idx + 4 })),
  ...baseMarketingInternationalData.map((item, idx) => ({ ...item, id: idx + 7 })),
  ...baseMarketingInternationalData.map((item, idx) => ({ ...item, id: idx + 10 })),
  ...baseMarketingInternationalData.map((item, idx) => ({ ...item, id: idx + 13 })),
  ...baseMarketingInternationalData.map((item, idx) => ({ ...item, id: idx + 16 })),
  ...baseMarketingInternationalData.map((item, idx) => ({ ...item, id: idx + 19 })),
  ...baseMarketingInternationalData.map((item, idx) => ({ ...item, id: idx + 22 })),
  ...baseMarketingInternationalData.map((item, idx) => ({ ...item, id: idx + 25 })),
];

export const getStaffByDepartment = (department: string): StaffMember[] => {
  switch (department) {
    case 'Руководство и административный отдел':
      return leadershipData;
    case 'Отдел по развитию экспорта':
      return exportDevelopmentData;
    case 'Финансово-экономический отдел':
      return financialEconomicData;
    case 'Отдел маркетинга и международных связей':
      return marketingInternationalData;
    default:
      return [];
  }
};

export const getAllDepartments = (): string[] => {
  return [
    'Руководство и административный отдел',
    'Отдел по развитию экспорта',
    'Финансово-экономический отдел',
    'Отдел маркетинга и международных связей',
  ];
};
