import type { Profile } from '@/types/profile'

export const PROFILE: Profile = {
  name: { ru: 'Никита', en: 'Nikita' },
  role: { ru: 'Frontend-разработчик', en: 'Frontend developer' },
  location: { ru: 'Томск', en: 'Tomsk' },
  commercialExperience: { ru: '1 год', en: '1 year' },
  commercialSince: '2025-11',
  developmentSince: 2023,
  summary: {
    ru: 'Разрабатываю веб-интерфейсы на современных технологиях: каталоги, формы и элементы управления для сайтов и настольных приложений. Работаю с React, TypeScript и Bitrix, пишу парсеры для наполнения каталога.',
    en: 'I build web interfaces with modern tools: catalogs, forms and controls for websites and desktop apps. I work with React, TypeScript and Bitrix, and write parsers that fill the catalog.',
  },
}
