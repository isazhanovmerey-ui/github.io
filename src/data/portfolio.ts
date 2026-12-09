export const profile = {
  name: 'Исажанов Мерей',
  role: 'Backend-разработчик',
  location: 'Астана, Казахстан',
  education: 'Студент 1 курса направления «Программное обеспечение»',
  about: [
    'Занимаюсь разработкой серверной логики, проектированием баз данных и созданием Telegram-ботов. Мне нравится превращать прикладные задачи — от учёта заявок до аналитики метрик — в работающие сервисы с чистой структурой данных.',
    'Учусь быстро, аккуратно отношусь к деталям и постоянно практикуюсь на собственных проектах: от консольных утилит на Python и C# до полноценных API на FastAPI с PostgreSQL.',
  ],
  goal: 'Ищу стажировку или позицию Junior Backend-разработчика, чтобы применять свои навыки в реальных продуктовых задачах и расти в сильной команде.',
};

export const skillGroups = [
  {
    title: 'Hard skills',
    accent: 'emerald' as const,
    icon: 'code' as const,
    skills: ['Python', 'PostgreSQL', 'SQLite', 'C#', 'FastAPI', 'Git и GitHub', 'HTML/CSS/JS (базово)', 'PyQt'],
  },
  {
    title: 'Soft skills',
    accent: 'sky' as const,
    icon: 'users' as const,
    skills: ['Работа в команде', 'Тайм-менеджмент', 'Английский язык — чтение технической документации'],
  },
  {
    title: 'AI-грамотность',
    accent: 'amber' as const,
    icon: 'sparkles' as const,
    skills: ['Промпт-инжиниринг', 'Проверка и ревью кода, сгенерированного ИИ'],
  },
];

export const projects = [
  {
    title: 'Платформа аналитики KPI предприятия',
    description:
      'Многоэтапная система для сбора и анализа показателей эффективности. Данные агрегируются из разных источников, сохраняются в PostgreSQL и преобразуются в наглядные отчёты по подразделениям.',
    stack: ['Python', 'PostgreSQL'],
    icon: 'chart' as const,
  },
  {
    title: 'Telegram-бот техподдержки колледжа',
    description:
      'Бот на pyTelegramBotAPI с базой на PostgreSQL. Поддерживает многошаговое создание заявок: пользователь последовательно указывает тему и описание, а затем отслеживает статус обращения в реальном времени.',
    stack: ['Python', 'pyTelegramBotAPI', 'PostgreSQL'],
    icon: 'bot' as const,
  },
  {
    title: 'Сервис прогноза погоды',
    description:
      'Связка FastAPI и OpenWeatherMap API с Telegram-ботом: пользователь отправляет название города и получает актуальный прогноз — температуру, влажность и условия прямо в мессенджере.',
    stack: ['Python', 'FastAPI', 'OpenWeatherMap API', 'Telegram Bot API'],
    icon: 'cloud' as const,
  },
];

export const contacts = [
  {
    label: 'GitHub',
    value: 'github.com/example',
    href: 'https://github.com/example',
    icon: 'github' as const,
  },
  {
    label: 'Telegram',
    value: 't.me/example',
    href: 'https://t.me/example',
    icon: 'send' as const,
  },
  {
    label: 'Email',
    value: 'example@mail.com',
    href: 'mailto:example@mail.com',
    icon: 'mail' as const,
  },
];

export const navLinks = [
  { href: '#about', label: 'Обо мне' },
  { href: '#skills', label: 'Навыки' },
  { href: '#projects', label: 'Проекты' },
  { href: '#contacts', label: 'Контакты' },
];
