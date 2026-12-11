export const ROUTES = {
  HOME: '/',
  SKILL: '/skill/:id',
  PROFILE: '/profile',
  FAVORITES: '/favorites',
  CREATE: '/create',
  LOGIN: '/login',
  REGISTER: '/register',
} as const

export const LOCAL_STORAGE_KEYS = {
  AUTH_USER: 'skillswap_auth_user',
  FAVORITES: 'skillswap_favorites',
  REQUESTS: 'skillswap_requests',
  THEME: 'skillswap_theme',
} as const

export interface SkillSubcategory {
  id: string
  name: string
}

export interface SkillCategory {
  id: string
  name: string
  subcategories: SkillSubcategory[]
}

export const SKILL_CATEGORIES: readonly SkillCategory[] = [
  {
    id: 'business-and-career',
    name: 'Бизнес и карьера',
    subcategories: [
      { id: 'team-management', name: 'Управление командой' },
      { id: 'marketing-and-advertising', name: 'Маркетинг и реклама' },
      { id: 'sales-and-negotiations', name: 'Продажи и переговоры' },
      { id: 'personal-brand', name: 'Личный бренд' },
      { id: 'resume-and-interview', name: 'Резюме и собеседование' },
      { id: 'time-management', name: 'Тайм-менеджмент' },
      { id: 'project-management', name: 'Проектное управление' },
      { id: 'entrepreneurship', name: 'Предпринимательство' },
    ],
  },
  {
    id: 'creativity-and-art',
    name: 'Творчество и искусство',
    subcategories: [
      { id: 'drawing-and-illustration', name: 'Рисование и иллюстрация' },
      { id: 'photography', name: 'Фотография' },
      { id: 'video-editing', name: 'Видеомонтаж' },
      { id: 'music-and-sound', name: 'Музыка и звук' },
      { id: 'acting', name: 'Актёрское мастерство' },
      { id: 'creative-writing', name: 'Креативное письмо' },
      { id: 'art-therapy', name: 'Арт-терапия' },
      { id: 'decor-and-diy', name: 'Декор и DIY' },
    ],
  },
  {
    id: 'foreign-languages',
    name: 'Иностранные языки',
    subcategories: [
      { id: 'english', name: 'Английский' },
      { id: 'french', name: 'Французский' },
      { id: 'spanish', name: 'Испанский' },
      { id: 'german', name: 'Немецкий' },
      { id: 'chinese', name: 'Китайский' },
      { id: 'japanese', name: 'Японский' },
      { id: 'exam-prep', name: 'Подготовка к экзаменам (IELTS, TOEFL)' },
    ],
  },
  {
    id: 'education-and-development',
    name: 'Образование и развитие',
    subcategories: [
      { id: 'personal-development', name: 'Личностное развитие' },
      { id: 'learning-skills', name: 'Навыки обучения' },
      { id: 'cognitive-techniques', name: 'Когнитивные техники' },
      { id: 'speed-reading', name: 'Скорочтение' },
      { id: 'teaching-skills', name: 'Навыки преподавания' },
      { id: 'coaching', name: 'Коучинг' },
    ],
  },
  {
    id: 'home-and-coziness',
    name: 'Дом и уют',
    subcategories: [
      { id: 'cleaning-and-organization', name: 'Уборка и организация' },
      { id: 'home-finances', name: 'Домашние финансы' },
      { id: 'cooking', name: 'Приготовление еды' },
      { id: 'houseplants', name: 'Домашние растения' },
      { id: 'repair', name: 'Ремонт' },
      { id: 'storage', name: 'Хранение вещей' },
    ],
  },
  {
    id: 'health-and-lifestyle',
    name: 'Здоровье и лайфстайл',
    subcategories: [
      { id: 'yoga-and-meditation', name: 'Йога и медитация' },
      { id: 'nutrition-and-healthy-lifestyle', name: 'Питание и ЗОЖ' },
      { id: 'mental-health', name: 'Ментальное здоровье' },
      { id: 'mindfulness', name: 'Осознанность' },
      { id: 'physical-training', name: 'Физические тренировки' },
      { id: 'sleep-and-recovery', name: 'Сон и восстановление' },
      { id: 'work-life-balance', name: 'Баланс жизни и работы' },
    ],
  },
] as const

export const CITIES = [
  'Абакан',
  'Архангельск',
  'Владивосток',
  'Волгоград',
  'Воронеж',
  'Екатеринбург',
  'Иркутск',
  'Казань',
  'Калининград',
  'Кемерово',
  'Краснодар',
  'Красноярск',
  'Москва',
  'Нижний Новгород',
  'Новосибирск',
  'Омск',
  'Пермь',
  'Ростов-на-Дону',
  'Самара',
  'Санкт-Петербург',
  'Сочи',
  'Тюмень',
  'Уфа',
  'Челябинск',
  'Ярославль',
] as const

export type City = (typeof CITIES)[number]

// Цвета для тегов в зависимости от категории навыка
export const CATEGORY_TAG_COLORS: Record<string, { bg: string; text: string }> = {
  'business-and-career': { bg: '#e0e7ff', text: '#3730a3' },
  'creativity-and-art': { bg: '#fce7f3', text: '#831843' },
  'foreign-languages': { bg: '#fef3c7', text: '#92400e' },
  'education-and-development': { bg: '#f3e8ff', text: '#6b21a8' },
  'home-and-coziness': { bg: '#ffedd5', text: '#9a3412' },
  'health-and-lifestyle': { bg: '#dcfce7', text: '#166534' },
  'default': { bg: '#f3f4f6', text: '#374151' },
};

// Функция для получения цвета по id категории
export const getTagColors = (categoryId?: string) => {
  if (!categoryId) return CATEGORY_TAG_COLORS['default'];
  return CATEGORY_TAG_COLORS[categoryId] || CATEGORY_TAG_COLORS['default'];
};


// Максимальное количество видимых тегов в одной секции
export const MAX_VISIBLE_TAGS = 2;