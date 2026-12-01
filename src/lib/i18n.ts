import { useUIStore } from '@/app/store'
import type { LocalizedText, Locale } from '@/types/i18n'

/** Достаёт нужный язык из локализованного текста — единая точка для этого на весь проект. */
export function pick(locale: Locale, text: LocalizedText): string {
  return text[locale]
}

/**
 * Статичные строки интерфейса (не данные проектов — те лежат рядом со своими
 * полями в data/projects.ts как LocalizedText). Один плоский объект по
 * разделам сайта, а не десятки отдельных экспортов.
 */
const STRINGS = {
  ru: {
    layout: {
      skipToContent: 'К содержанию',
    },
    header: {
      mainNav: 'Основная навигация',
      homeLabel: 'Никита — на главную',
      openMenu: 'Открыть меню',
      closeMenu: 'Закрыть меню',
      switchLanguage: 'Переключить язык интерфейса на английский (EN)',
      switchToLight: 'Переключить на светлую тему',
      switchToDark: 'Переключить на тёмную тему',
    },
    nav: {
      experience: 'Опыт',
      contact: 'Контакты',
      projects: 'Проекты',
    },
    hero: {
      experienceLabel: 'Коммерческий опыт',
      locationLabel: 'Локация',
      developmentLabel: 'Опыт разработки',
      since: 'с',
      contactCta: 'Связаться',
      resumeCta: 'Резюме',
    },
    experience: {
      title: 'Опыт',
      commercialTitle: 'Коммерческий опыт',
      developmentTitle: 'Опыт разработки',
      tasksTitle: 'Задачи',
      stackTitle: 'Стек',
      educationTitle: 'Образование',
      present: 'настоящее время',
    },
    work: {
      title: 'Проекты',
      filterAriaLabel: 'Фильтр по технологии',
      emptyPrefix: 'По технологии',
      emptySuffix: 'проектов пока нет.',
      resetFilter: 'Сбросить фильтр',
      stackAriaLabel: 'Стек проекта',
    },
    contact: {
      copyEmail: 'Скопировать email',
      emailCopied: 'Email скопирован',
    },
    footer: {
      liteMode: 'Лёгкий режим',
    },
    project: {
      demo: 'Демо',
      repo: 'Репозиторий',
      backHome: 'На главную',
      keyResults: 'Ключевые результаты',
      problem: 'Задача',
      solution: 'Решение',
      outcome: 'Результат',
      lessons: 'Что не получилось',
      gallery: 'Галерея',
      galleryAriaLabel: 'Галерея проекта',
      lightboxAriaLabel: 'Просмотр изображения',
      close: 'Закрыть',
      prevImage: 'Предыдущее изображение',
      nextImage: 'Следующее изображение',
      prevProject: 'Предыдущий проект',
      nextProject: 'Следующий проект',
      otherProjectsAriaLabel: 'Другие проекты',
    },
    resume: {
      title: 'Резюме',
      download: 'Скачать PDF',
      hint: 'В диалоге печати выберите «Сохранить как PDF».',
      backHome: 'На главную',
      contacts: 'Контакты',
      projects: 'Проекты',
      technologies: 'Технологии',
      experiencePrefix: 'Коммерческий опыт:',
    },
    status: {
      live: 'Завершён',
      wip: 'В разработке',
      archived: 'В архиве',
    },
    notFound: {
      title: 'Страница не найдена',
      body: 'Такого адреса нет на сайте.',
      backHome: 'На главную',
    },
  },
  en: {
    layout: {
      skipToContent: 'Skip to content',
    },
    header: {
      mainNav: 'Main navigation',
      homeLabel: 'Nikita — home',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      switchLanguage: 'Switch interface language to Russian (RU)',
      switchToLight: 'Switch to light theme',
      switchToDark: 'Switch to dark theme',
    },
    nav: {
      experience: 'Experience',
      contact: 'Contact',
      projects: 'Projects',
    },
    hero: {
      experienceLabel: 'Commercial experience',
      locationLabel: 'Location',
      developmentLabel: 'Development experience',
      since: 'since',
      contactCta: 'Get in touch',
      resumeCta: 'Resume',
    },
    experience: {
      title: 'Experience',
      commercialTitle: 'Commercial experience',
      developmentTitle: 'Development experience',
      tasksTitle: 'Tasks',
      stackTitle: 'Stack',
      educationTitle: 'Education',
      present: 'present',
    },
    work: {
      title: 'Projects',
      filterAriaLabel: 'Filter by technology',
      emptyPrefix: 'No projects with',
      emptySuffix: 'yet.',
      resetFilter: 'Reset filter',
      stackAriaLabel: 'Project stack',
    },
    contact: {
      copyEmail: 'Copy email',
      emailCopied: 'Email copied',
    },
    footer: {
      liteMode: 'Lite mode',
    },
    project: {
      demo: 'Demo',
      repo: 'Repository',
      backHome: 'Back to home',
      keyResults: 'Key results',
      problem: 'Problem',
      solution: 'Solution',
      outcome: 'Outcome',
      lessons: "What didn't work out",
      gallery: 'Gallery',
      galleryAriaLabel: 'Project gallery',
      lightboxAriaLabel: 'Image viewer',
      close: 'Close',
      prevImage: 'Previous image',
      nextImage: 'Next image',
      prevProject: 'Previous project',
      nextProject: 'Next project',
      otherProjectsAriaLabel: 'Other projects',
    },
    resume: {
      title: 'Resume',
      download: 'Download PDF',
      hint: 'In the print dialog, choose “Save as PDF”.',
      backHome: 'Back to home',
      contacts: 'Contacts',
      projects: 'Projects',
      technologies: 'Technologies',
      experiencePrefix: 'Commercial experience:',
    },
    status: {
      live: 'Completed',
      wip: 'In progress',
      archived: 'Archived',
    },
    notFound: {
      title: 'Page not found',
      body: "This page doesn't exist.",
      backHome: 'Back to home',
    },
  },
} as const satisfies Record<Locale, unknown>

export function useLocale(): Locale {
  return useUIStore((state) => state.locale)
}

/** Строки интерфейса для текущего языка — `const t = useT(); t.nav.projects`. */
export function useT() {
  return STRINGS[useLocale()]
}
