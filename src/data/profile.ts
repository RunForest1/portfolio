import type { Profile } from '@/types/profile'

export const PROFILE: Profile = {
  name: { ru: 'Никита', en: 'Nikita' },
  role: { ru: 'Frontend-разработчик', en: 'Frontend developer' },
  location: { ru: 'Томск', en: 'Tomsk' },
  commercialExperience: { ru: '1 год', en: '1 year' },
  commercialSince: '2025-11',
  developmentSince: 2023,
  summary: {
    ru: 'Разрабатываю интерфейсы на React, верстаю и пишу парсеры для Bitrix. Коммерческий опыт — год, до этого — собственные проекты и учёба с 2023 года.',
    en: 'I build React interfaces, write markup and parsers for Bitrix. One year of commercial experience, before that — independent projects and study since 2023.',
  },
}
