/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Job, Profile, Application } from './types';

export const INITIAL_JOBS: Job[] = [
  {
    id: 'job-1',
    title: 'Senior Frontend Developer',
    companyName: 'FinTech Solutions Pro',
    companyLogoUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCjA2liyryEMQ5UIJMfMxYICpBpTT7dUBvIkybqSMUg705IeNuUb-aGac-RjYMf1DXaU63rUxMcDnWrRM7-iNnQ-0cVe_wmsk0XynpHpkIB3QOzVw1EqSjA_cAtk-vxWKq3D-WinAO8eSDotw-r5899uel_SFJO4o93GNR26ssREO0w82Zce5IQMsjuSH6RoFMPJu6aaBbAX-_eCre6vF-lYR1WKLiqUWzASogfPRlt54QucTmzLbwNqinvdinbBVp2IyS9H6dkjlY',
    companyInitials: 'FS',
    logoBg: 'bg-emerald-50 text-emerald-600',
    salaryText: '$2,500 - $3,500',
    salaryMin: 215000, // in KGS for filtering (~2500 USD)
    salaryMax: 300000,
    currency: 'USD',
    location: 'Бишкек, КР',
    jobType: 'Full-time',
    level: 'Senior',
    description: `Мы ищем талантливого Senior Frontend разработчика, который присоединится к нашей динамичной команде в FinTech Solutions Pro. Вы будете работать над созданием высокопроизводительных интерфейсов для наших международных клиентов, используя самые современные технологии.

Ваша роль будет включать проектирование архитектуры фронтенда, оптимизацию производительности и наставничество младших разработчиков. Мы ценим инициативность и стремление к качественному коду.`,
    requirements: [
      'Глубокие знания JavaScript (ES6+), TypeScript и экосистемы React.',
      'Опыт работы со стейт-менеджерами (Redux Toolkit, Zustand).',
      'Понимание принципов UI/UX и адаптивной верстки (Tailwind CSS).',
      'Опыт работы с REST API и WebSocket.',
      'Английский на уровне чтения технической документации.'
    ],
    perks: {
      office: 'Современный офис в центре города, безлимитный кофе, зоны отдыха и регулярные тимбилдинги.',
      development: 'Оплата профильных курсов, конференций и доступ к внутренней библиотеке знаний.'
    },
    recruiter: {
      name: 'Нина Каримова',
      title: 'Head of Recruitment',
      avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBPvPBDd2W-MJXWR1IUWp03g4SqZrW4D-TbcHCIDcMW-EZqPoGboQ6r8DVHjDVgwxQ_ccQBt4b437RhDaPTW6ilfPxYKdj-s1VuAshGoqgS4BP1zth_oxVzNP1vNNQ1j5Uy9jMGpQS1lA-50cvzFOl5MnYi3ow6eh_VquDJx6RPQxjIO4dBBfjW1Fg0ZQ_GtLb70sdON6UJflV2DMKvsMO9Mgh6-lxkkmp0j00mOKw2JtDMkiQpb9qbsmFBzyj1loFN14rcfPDm1R4'
    },
    companyDescription: 'Ведущий разработчик финансовых технологий в Центральной Азии. Мы создаем продукты, которыми пользуются миллионы.',
    category: 'IT',
    datePosted: '1 день назад',
    address: 'ул. Токтогула, 125',
    officeBldg: 'БЦ "Авангард", 7 этаж'
  },
  {
    id: 'job-2',
    title: 'Senior Product Designer',
    companyName: 'Global Tech Solutions',
    companyLogoUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB56Oe7KFlJfX-27bS3tKRi5l3YgpimPH-gYMvCKlr5dWCWipd9TFCphesnNZg1Ena7x6l4f8RqxL5EvEaAQICjL_pl6VBrzzqEOcvibmJvrmlJCx9oPt-4EparPbWubKuMEsgggY_hzPotLKaqo6HtsIOAUWpZcdoEsXqrcXC6UvqFDDriyLEXVdsb9vn3SHxqtVwVj38cIpDZN_oVpiU59ML0kDwEAhopJitDgu5CSuJ_AwrEP7MX-YjphigbUZSYZmEbJm9umf8',
    companyInitials: 'GT',
    logoBg: 'bg-teal-50 text-teal-600',
    salaryText: '$2,500 - $3,500',
    salaryMin: 215000,
    salaryMax: 300000,
    currency: 'USD',
    location: 'Бишкек, Центр',
    jobType: 'Remote',
    level: 'Senior',
    description: 'Мы расширяем нашу интернациональную команду продуктового дизайна и ищем опытного продуктового дизайнера, готового создавать интуитивно понятные интерфейсы нового поколения для сложных SaaS-продуктов.',
    requirements: [
      'Более 5 лет коммерческого опыта продуктового UX/UI дизайна.',
      'Глубокое знание Figma, Auto Layout, современной дизайн-системы.',
      'Умение проводить пользовательские тестирования и интервью.',
      'Разговорный английский уровень (Upper-Intermediate и выше).'
    ],
    perks: {
      office: 'Полностью удаленная работа, гибкий график, компенсация коворкинга.',
      development: 'Индивидуальный бюджет на обучение и профильную литературу.'
    },
    recruiter: {
      name: 'Алексей Смирнов',
      title: 'Lead Product Recruiter',
      avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAf94G9pjWqPwjOvGZzS8NdIIwLtym-UiMqiFg_ETV7ZYIyN1X8tZFexGkxML2UAEum4IZYQXJ9YmqUdJOdoICItEJhMphwzduCyLoMGcB15Z-E6MyIkac-5j8AkRQKFfyAkCrqa1e41Z5e_DOZ-pT3-02RtIL3s21UvADX03QbUhmD3FzROk5zp3OrFvgJECpp2b9HPJ01-YIMl2XU6C5i0cURzsecLrJDrgb8ZoXgWnND2IMsAU8ruohFlUftWijwVnORNPk58b4'
    },
    companyDescription: 'Международная технологическая компания, разрабатывающая крупномасштабные финансовые и enterprise решения.',
    category: 'Design',
    datePosted: '2 часа назад',
    address: 'ул. Абдрахманова, 170/1',
    officeBldg: 'БЦ "Орион", 3 этаж'
  },
  {
    id: 'job-3',
    title: 'Финансовый Аналитик',
    companyName: 'ОАО "КыргызИнвест"',
    companyLogoUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBRZtCSsB8mlWeNU94zT84V55VvkjUHdYn4oOfXDWTzkBnM_-kejBRvCIMond6ffdkmudj4Vltoo6Yka9HnE45pyfUp5MwJ0kwXheu9HlhkWjREAX59lY41-sjDuFNdofreZuqwyvBi9kOvNH8kHcXWAL5BaW3IzzrbBFaejSiXxd2AT7LsxJ_Os3C9kDSa_uTdMMlUkqgElEpDzkciW3GMZbk2a8Dqz26-NeFM3kpjVQD_ZHWxxSwZAxBRjDkzvTBLdKd4e3hlIoo',
    companyInitials: 'КИ',
    logoBg: 'bg-blue-50 text-blue-700',
    salaryText: '80,000 - 120,000 сом',
    salaryMin: 80000,
    salaryMax: 120000,
    currency: 'KGS',
    location: 'Бишкек',
    jobType: 'Full-time',
    level: 'Middle',
    description: 'ОАО \"КыргызИнвест\" приглашает на вакансию Финансового Аналитика в департамент корпоративных финансов. Вам предстоит оценивать инвестиционную привлекательность проектов, строить финансовые модели и готовить аналитические отчеты.',
    requirements: [
      'Высшее экономическое/финансовое образование.',
      'Опыт финансового моделирования от 2-х лет.',
      'Отличное знание Excel, умение составлять сложные формулы и макросы.',
      'Внимательность к деталям, понимание стандартов МСФО.'
    ],
    perks: {
      office: 'Стабильность, ДМС с первого месяца, льготное кредитование для сотрудников.',
      development: 'Корпоративный университет, регулярные внутренние тренинги и сертификация CFA.'
    },
    recruiter: {
      name: 'Гульнара Маматова',
      title: 'Руководитель HR',
      avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBPvPBDd2W-MJXWR1IUWp03g4SqZrW4D-TbcHCIDcMW-EZqPoGboQ6r8DVHjDVgwxQ_ccQBt4b437RhDaPTW6ilfPxYKdj-s1VuAshGoqgS4BP1zth_oxVzNP1vNNQ1j5Uy9jMGpQS1lA-50cvzFOl5MnYi3ow6eh_VquDJx6RPQxjIO4dBBfjW1Fg0ZQ_GtLb70sdON6UJflV2DMKvsMO9Mgh6-lxkkmp0j00mOKw2JtDMkiQpb9qbsmFBzyj1loFN14rcfPDm1R4'
    },
    companyDescription: 'Один из крупнейших инвестиционно-коммерческих банков Кыргызстана с надежной позицией на рынке.',
    category: 'Sales',
    datePosted: '5 часов назад',
    address: 'пр. Манаса, 40',
    officeBldg: 'Главный офис, 4 этаж'
  },
  {
    id: 'job-4',
    title: 'Middle Marketing Manager',
    companyName: 'Agency One',
    companyLogoUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC6H-jzgCFepHvVTyfSzmCh1bZTfFPIrrn3eaCbO9_3s2GzjJaa0VIde_7IJzY_NxsBynJ4hdKITa11WgR_buPsw6TGz1gms3Y1YpVPKbfgQMHeuav0UkiWIMx1By3LA2JJiP73IplV-zJK_qeqh5wMdF4-EaELwawovVnKrngOY1x5x5dGzditsFJqXDRyDl9AkCuEDrPH80RTEfDo5S3dOlgrbaiGgM4e5eqYPgBHS4FwpLxsN5Dez4VY5sbUDY3-h3TMs7IEAhA',
    companyInitials: 'AO',
    logoBg: 'bg-orange-50 text-orange-600',
    salaryText: '65,000+ сом',
    salaryMin: 65000,
    salaryMax: 100000,
    currency: 'KGS',
    location: 'Бишкек, Ош',
    jobType: 'Project',
    level: 'Middle',
    description: 'Мы ищем креативного Middle маркетолога для управления масштабными digital-кампаниями наших клиентов в Бишкеке и Оше. Вы будете координировать команду SMM, таргетологов и дизайнеров.',
    requirements: [
      'Опыт работы интернет-маркетологом в агентстве от 2 лет.',
      'Глубокое понимание рекламных кабинетов Meta, Telegram Ads, Google Ads.',
      'Портфолио реализованных маркетинговых кейсов с ROI.',
      'Умение анализировать метрики CAC, LTV, ROAS.'
    ],
    perks: {
      office: 'Стильный лофт-офис в центре, дружелюбная молодая команда, регулярные пицца-пятницы.',
      development: 'Кураторство от топовых маркетологов СНГ, компенсация лекций.'
    },
    recruiter: {
      name: 'Эльвира Саматова',
      title: 'Talent Acquisition',
      avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBPvPBDd2W-MJXWR1IUWp03g4SqZrW4D-TbcHCIDcMW-EZqPoGboQ6r8DVHjDVgwxQ_ccQBt4b437RhDaPTW6ilfPxYKdj-s1VuAshGoqgS4BP1zth_oxVzNP1vNNQ1j5Uy9jMGpQS1lA-50cvzFOl5MnYi3ow6eh_VquDJx6RPQxjIO4dBBfjW1Fg0ZQ_GtLb70sdON6UJflV2DMKvsMO9Mgh6-lxkkmp0j00mOKw2JtDMkiQpb9qbsmFBzyj1loFN14rcfPDm1R4'
    },
    companyDescription: 'Креативное агентство полного цикла, разрабатывающее сильные SMM- и диджитал-стратегии для ведущих брендов.',
    category: 'Marketing',
    datePosted: '3 часа назад',
    address: 'ул. Киевская, 114',
    officeBldg: 'БЦ "Метрополь", 3 этаж'
  },
  {
    id: 'job-5',
    title: 'Junior Python Developer',
    companyName: 'CodeWave',
    companyInitials: 'CW',
    logoBg: 'bg-violet-50 text-violet-600',
    salaryText: '45,000 сом',
    salaryMin: 45000,
    salaryMax: 65000,
    currency: 'KGS',
    location: 'Бишкек',
    jobType: 'Full-time',
    level: 'Junior',
    description: 'Мы ищем начинающего Python-разработчика для участия в разработке веб-сервисов и API для нашей внутренней платформы автоматизации.',
    requirements: [
      'Уверенное знание синтаксиса Python 3.',
      'Базовое понимание Django или FastAPI.',
      'Знание SQL (PostgreSQL, SQLite) и основ работы с базами данных.',
      'Понимание работы Git и систем контроля версий.'
    ],
    perks: {
      office: 'Гибкое начало рабочего дня, современное железо, бесплатная парковка.',
      development: '强力 наставничество от Senior Python инженеров, ревью кода.'
    },
    recruiter: {
      name: 'Игорь Денисов',
      title: 'Tech Recruiter',
      avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAf94G9pjWqPwjOvGZzS8NdIIwLtym-UiMqiFg_ETV7ZYIyN1X8tZFexGkxML2UAEum4IZYQXJ9YmqUdJOdoICItEJhMphwzduCyLoMGcB15Z-E6MyIkac-5j8AkRQKFfyAkCrqa1e41Z5e_DOZ-pT3-02RtIL3s21UvADX03QbUhmD3FzROk5zp3OrFvgJECpp2b9HPJ01-YIMl2XU6C5i0cURzsecLrJDrgb8ZoXgWnND2IMsAU8ruohFlUftWijwVnORNPk58b4'
    },
    companyDescription: 'Разработчик облачных решений и веб-сервисов для повышения эффективности бизнеса.',
    category: 'IT',
    datePosted: '2 часа назад',
    address: 'ул. Ахунбаева, 122',
    officeBldg: 'Офис CodeWave, 2 этаж'
  },
  {
    id: 'job-6',
    title: 'Администратор магазина',
    companyName: 'Retail Plus',
    companyInitials: 'RP',
    logoBg: 'bg-rose-50 text-rose-600',
    salaryText: '35,000 сом',
    salaryMin: 35000,
    salaryMax: 50000,
    currency: 'KGS',
    location: 'Бишкек',
    jobType: 'Сменный',
    level: 'Middle',
    description: 'Сеть супермаркетов Retail Plus приглашает опытных и коммуникабельных сотрудников на должность администратора торгового зала.',
    requirements: [
      'Опыт работы в розничной торговле от 1 года.',
      'Умение управлять персоналом зала, составлять графики смен.',
      'Знание кассовой дисциплины, уверенный пользователь ПК.',
      'Доброжелательность и умение разрешать конфликтные ситуации.'
    ],
    perks: {
      office: 'Стабильные выплаты 2 раза в месяц, бесплатное питание во время смены.',
      development: 'Возможность быстрого карьерного роста до управляющего магазином.'
    },
    recruiter: {
      name: 'Мадина Маратова',
      title: 'HR Manager',
      avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBPvPBDd2W-MJXWR1IUWp03g4SqZrW4D-TbcHCIDcMW-EZqPoGboQ6r8DVHjDVgwxQ_ccQBt4b437RhDaPTW6ilfPxYKdj-s1VuAshGoqgS4BP1zth_oxVzNP1vNNQ1j5Uy9jMGpQS1lA-50cvzFOl5MnYi3ow6eh_VquDJx6RPQxjIO4dBBfjW1Fg0ZQ_GtLb70sdON6UJflV2DMKvsMO9Mgh6-lxkkmp0j00mOKw2JtDMkiQpb9qbsmFBzyj1loFN14rcfPDm1R4'
    },
    companyDescription: 'Успешно развивающаяся розничная сеть современных супермаркетов у дома.',
    category: 'Service',
    datePosted: '4 часа назад',
    address: 'ул. Байтик Баатыра, 17',
    officeBldg: 'Магазин Retail Plus Centric'
  },
  {
    id: 'job-7',
    title: 'Специалист техподдержки',
    companyName: 'NetLink',
    companyInitials: 'NL',
    logoBg: 'bg-indigo-50 text-indigo-600',
    salaryText: '30,000 сом',
    salaryMin: 30000,
    salaryMax: 45000,
    currency: 'KGS',
    location: 'Бишкек',
    jobType: 'Part-time',
    level: 'Entry',
    description: 'Мы ищем дружелюбного сотрудника поддержки на входящие запросы от наших клиентов. Помощь в решении базовых технических вопросов по работе интернета.',
    requirements: [
      'Хорошая дикция, грамотная русская и кыргызская речь.',
      'Базовая компьютерная грамотность.',
      'Стрессоустойчивость, обучаемость.',
      'Опыт в поддержке будет вашим преимуществом.'
    ],
    perks: {
      office: 'Почасовая оплата, гибкие смены по 4 или 6 часов, работа в современном контакт-центре.',
      development: 'Обучение за счет компании, тренинги по коммуникации и переговорам.'
    },
    recruiter: {
      name: 'Чынгыз Асанов',
      title: 'Support Team Lead',
      avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAf94G9pjWqPwjOvGZzS8NdIIwLtym-UiMqiFg_ETV7ZYIyN1X8tZFexGkxML2UAEum4IZYQXJ9YmqUdJOdoICItEJhMphwzduCyLoMGcB15Z-E6MyIkac-5j8AkRQKFfyAkCrqa1e41Z5e_DOZ-pT3-02RtIL3s21UvADX03QbUhmD3FzROk5zp3OrFvgJECpp2b9HPJ01-YIMl2XU6C5i0cURzsecLrJDrgb8ZoXgWnND2IMsAU8ruohFlUftWijwVnORNPk58b4'
    },
    companyDescription: 'Ведущий интернет-провайдер и интегратор телекоммуникационных систем в Бишкеке.',
    category: 'Service',
    datePosted: '6 часов назад',
    address: 'ул. Шопокова, 89',
    officeBldg: 'БЦ "Silk Road", 2 этаж'
  },
  {
    id: 'tracker-job-1',
    title: 'Senior UI Designer',
    companyName: 'Optimism Tech Solutions',
    companyInitials: 'OP',
    logoBg: 'bg-amber-50 text-amber-600',
    salaryText: '$2,500 - $3,500',
    salaryMin: 215000,
    salaryMax: 300000,
    currency: 'USD',
    location: 'Бишкек',
    jobType: 'Full-time',
    level: 'Senior',
    description: 'Вы будете проектировать сложные интуитивные интерфейсы для финтех мобильных приложений.',
    requirements: ['Фантастические навыки UI дизайна в Figma.', 'Знание дизайн-систем.', 'Портфолио в Behance/Dribbble.'],
    perks: { office: 'Комфортный офис', development: 'Курсы' },
    recruiter: { name: 'Эмиль', title: 'HR', avatarUrl: '' },
    companyDescription: 'Optimism Tech Solutions - проектирование мобильных интерфейсов под ключ.',
    category: 'Design',
    datePosted: '2 дня назад',
    address: 'ул. Токтогула, 125',
    officeBldg: 'БЦ "Авангард"'
  },
  {
    id: 'tracker-job-2',
    title: 'Python Developer',
    companyName: 'DataFlow Kyrgyzstan',
    companyInitials: 'DF',
    logoBg: 'bg-emerald-50 text-emerald-600',
    salaryText: '80,000 - 120,000 сом',
    salaryMin: 80000,
    salaryMax: 120000,
    currency: 'KGS',
    location: 'Удаленно',
    jobType: 'Remote',
    level: 'Middle',
    description: 'Backend Python разработка сложных высоконагруженных систем финансового анализа.',
    requirements: ['SQL', 'FastAPI/Django', 'Docker'],
    perks: { office: 'Удаленная работа', development: 'Tech книги' },
    recruiter: { name: 'Дарья', title: 'Recruiter', avatarUrl: '' },
    companyDescription: 'Динамичный финтех стартап.',
    category: 'IT',
    datePosted: '3 дня назад',
    address: 'ул. Тоголок Молдо, 60',
    officeBldg: 'Офис DataFlow'
  },
  {
    id: 'tracker-job-3',
    title: 'Product Manager',
    companyName: 'Kreativ Group',
    companyInitials: 'KG',
    logoBg: 'bg-gray-100 text-gray-700',
    salaryText: '80,000 сом',
    salaryMin: 80000,
    salaryMax: 80000,
    currency: 'KGS',
    location: 'Бишкек',
    jobType: 'Full-time',
    level: 'Middle',
    description: 'Управление циклом разработки маркеплейс-платформы в крупном брендинговом агентстве.',
    requirements: ['A/B тестирование', 'Продуктовые метрики', 'Аналитика'],
    perks: { office: 'Современный хаб', development: 'Семинары' },
    recruiter: { name: 'Алина', title: 'Lead Recruiter', avatarUrl: '' },
    companyDescription: 'Kreativ Group - ведущее креативное и SMM агентство региона.',
    category: 'Marketing',
    datePosted: '5 дней назад',
    address: 'пер. Спортивный, 10',
    officeBldg: 'Хаб Креатив'
  },
  {
    id: 'tracker-job-4',
    title: 'Lead QA Engineer',
    companyName: 'FinTech KG',
    companyInitials: 'FT',
    logoBg: 'bg-cyan-50 text-cyan-600',
    salaryText: '100,000+ сом',
    salaryMin: 100000,
    salaryMax: 150000,
    currency: 'KGS',
    location: 'Гибрид',
    jobType: 'Remote', // can render "Hybrid"
    level: 'Senior',
    description: 'Организация и внедрение процессов автоматизации тестирования платежных шлюзов.',
    requirements: ['Selenium', 'CI/CD Pipelines', 'JS/Python scripting'],
    perks: { office: 'Гибридный формат', development: 'Конференции' },
    recruiter: { name: 'Таалай', title: 'HR Director', avatarUrl: '' },
    companyDescription: 'Экосистема быстрых цифровых платежей и банковских микро-сервисов.',
    category: 'IT',
    datePosted: '1 неделя назад',
    address: 'пр. Чуй, 115',
    officeBldg: 'БЦ "Капитал"'
  },
  {
    id: 'tracker-job-5',
    title: 'Frontend Developer',
    companyName: 'TechNova KG',
    companyInitials: 'TN',
    logoBg: 'bg-teal-50 text-teal-600',
    salaryText: '80k - 120k сом',
    salaryMin: 80000,
    salaryMax: 120000,
    currency: 'KGS',
    location: 'Бишкек',
    jobType: 'Full-time',
    level: 'Middle',
    description: 'Разработка корпоративных порталов на React + Redux с использованием передовых дизайн-систем.',
    requirements: ['React', 'Redux', 'Tailwind'],
    perks: { office: 'Спортзал', development: 'Книги' },
    recruiter: { name: 'Максим', title: 'Tech Recruiter', avatarUrl: '' },
    companyDescription: 'Разработчик заказного программного обеспечения.',
    category: 'IT',
    datePosted: '2 дня назад',
    address: 'ул. Ибраимова, 115',
    officeBldg: 'БЦ "Bishkek Suites"'
  },
  {
    id: 'tracker-job-6',
    title: 'UI/UX Designer',
    companyName: 'Digital Wings',
    companyInitials: 'DW',
    logoBg: 'bg-cyan-50 text-cyan-600',
    salaryText: '60k - 90k сом',
    salaryMin: 60000,
    salaryMax: 90000,
    currency: 'KGS',
    location: 'Удаленно',
    jobType: 'Remote',
    level: 'Middle',
    description: 'Создание адаптивных макетов сайтов и мобильных приложений для стартапов.',
    requirements: ['Figma', 'UI/UX', 'Анимации'],
    perks: { office: 'Remote', development: 'Дизайн митапы' },
    recruiter: { name: 'Мария', title: 'HR Specialist', avatarUrl: '' },
    companyDescription: 'Креативное крыло крупного венчурного фонда.',
    category: 'Design',
    datePosted: '4 дня назад',
    address: 'ул. Токтогула, 125',
    officeBldg: 'БЦ "Авангард"'
  }
];

export const INITIAL_PROFILE: Profile = {
  name: 'Азиз Исмаилов',
  title: 'Senior UI/UX Designer & Product Lead',
  avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB17aT2MBiFAoLOTuw9UeepRc0QiN5smmbXFmVM_cWqH8cK3sJyG7mrWEcoR8bk3JmzJkzLyt_xSNb216KCjiXBkAqQ5Bz5bBAnVKLuZuDNjTz-e1fcgoh0PShI162isBRw7PQ6Wi6kxvJ8PtTuxGFQ0ld4MIcZQEn1duuwVcnAv9s3xzdeU7MQO9BrJOFOXO5-J-fvRYIZxMeT2fQl_oSIuOvPh55pTmSEMZYEX_NFszf8A1fuG6M8-HahLCc3ixPZOTpteS3IPXs',
  email: 'aziz.ismailov@email.com',
  location: 'Бишкек, Кыргызстан',
  isPro: true,
  resumeFile: {
    name: 'Aziz_Ismailov_UX_2024.pdf',
    updatedAt: '2 дня назад',
    size: '2.4 MB'
  },
  videoFile: {
    name: 'Видео-визитка.mp4',
    updatedAt: '1 месяц назад',
    size: '15 MB'
  },
  monthlyViews: 124,
  activityPercentage: 12
};

export const INITIAL_APPLICATIONS = (jobs: Job[]): Application[] => [
  {
    id: 'app-1',
    job: jobs.find(j => j.id === 'tracker-job-1') || jobs[1],
    status: 'interview',
    progress: 66,
    dateUpdated: 'Вчера',
    completed: false
  },
  {
    id: 'app-2',
    job: jobs.find(j => j.id === 'tracker-job-2') || jobs[2],
    status: 'reviewing',
    progress: 33,
    dateUpdated: '3 дня назад',
    completed: false
  },
  {
    id: 'app-3',
    job: jobs.find(j => j.id === 'tracker-job-3') || jobs[3],
    status: 'rejected',
    progress: 100,
    dateUpdated: '5 дней назад',
    feedback: 'Спасибо за уделенное время. К сожалению, на текущий момент мы ищем специалиста с более сильным опытом работы во внешнеэкономической логистике. Мы сохраним ваше резюме в базе.',
    completed: true
  },
  {
    id: 'app-4',
    job: jobs.find(j => j.id === 'tracker-job-4') || jobs[4],
    status: 'applied',
    progress: 10,
    dateUpdated: '6 дней назад',
    completed: false
  }
];
