import type { LocalizedText } from '@/types/i18n'

/**
 * Сайт деплоится на GitHub Pages как project-сайт (https://runforest1.github.io/portfolio/,
 * см. .github/workflows/deploy-pages.yml и GITHUB_PAGES_BASE в vite.config.ts).
 * Значение используется в canonical, Open Graph, JSON-LD и при генерации
 * sitemap.xml/robots.txt (scripts/generate-seo-files.mjs) — единственное
 * место, где его нужно поменять, если позже появится свой домен (заодно
 * поправить base в vite.config.ts на '/' и продублированные теги в index.html).
 */
export const SITE_URL = 'https://runforest1.github.io/portfolio'

export const SITE_NAME: LocalizedText = {
  ru: 'Никита',
  en: 'Nikita',
}

export const SITE_DESCRIPTION: LocalizedText = {
  ru: 'Никита — фронтенд-разработчик из Томска. React, TypeScript, Bitrix, вёрстка и парсинг данных. Портфолио и резюме.',
  en: 'Nikita — a frontend developer from Tomsk. React, TypeScript, Bitrix, markup and data parsing. Portfolio and resume.',
}

export const JOB_TITLE: LocalizedText = {
  ru: 'Фронтенд-разработчик',
  en: 'Frontend developer',
}
