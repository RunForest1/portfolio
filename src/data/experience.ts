import type { EducationEntry, ExperienceEntry } from '@/types/experience'

export const COMMERCIAL_EXPERIENCE: ExperienceEntry[] = [
  {
    id: 'commercial-frontend',
    role: { ru: 'Frontend-разработчик', en: 'Frontend developer' },
    location: { ru: 'Томск', en: 'Tomsk' },
    start: '2025-11',
    current: true,
    summary: {
      ru: 'Коммерческая разработка интерфейсов и инструментов для Bitrix; проект в работе.',
      en: 'Commercial work on Bitrix interfaces and tooling; the project is in progress.',
    },
    tasks: [
      {
        ru: 'Создал скрипт-парсер для автоматического наполнения базы данных Bitrix: чтение одного XML-файла и пакетная обработка папок с XML.',
        en: 'Built a parser that fills the Bitrix database automatically: it reads a single XML file and processes folders of XML files in batches.',
      },
      {
        ru: 'Спроектировал структуру каталога на инфоблоках «Товар» и «Торговое предложение».',
        en: 'Designed the catalog structure on the “Product” and “Trade offer” infoblocks.',
      },
      {
        ru: 'Занимался вёрсткой и стилизацией интерфейсов на HTML, CSS, SCSS и Bootstrap.',
        en: 'Wrote and styled interfaces with HTML, CSS, SCSS and Bootstrap.',
      },
      {
        ru: 'Разрабатывал интерфейс на React-компонентах для встраивания в настольный продукт.',
        en: 'Built a React component interface for embedding into the desktop product.',
      },
      {
        ru: 'Разрабатывал собственный UI kit React-компонентов в Storybook.',
        en: 'Developed an in-house React UI kit documented in Storybook.',
      },
      {
        ru: 'Вёл всё перечисленное в одном проекте, который сейчас находится в разработке.',
        en: 'Worked on all of the above in one project that is still in development.',
      },
    ],
    stack: ['bitrix', 'php', 'html', 'css', 'javascript', 'bootstrap', 'scss', 'react', 'typescript', 'storybook'],
  },
]

export const DEVELOPMENT_EXPERIENCE: ExperienceEntry[] = [
  {
    id: 'independent-development',
    role: { ru: 'Самостоятельная разработка', en: 'Independent development' },
    location: { ru: 'Томск', en: 'Tomsk' },
    start: '2023',
    current: true,
    summary: {
      ru: 'Pet-проекты, учёба и практика: разбираю технологии через собственные задачи.',
      en: 'Pet projects, study and practice: I learn technologies through my own tasks.',
    },
    tasks: [
      {
        ru: 'С 2023 года изучаю фронтенд и закрепляю технологии в собственных проектах.',
        en: 'Since 2023 I have been studying frontend and applying the technologies in my own projects.',
      },
      {
        ru: 'Собрал Nursery — платформу для обучения с проверкой кода в Docker-контейнере.',
        en: 'Built Nursery — a study platform with code checks in a Docker container.',
      },
      {
        ru: 'Собрал Ranger — CI/CD-хаб для домашнего сервера.',
        en: 'Built Ranger — a CI/CD hub for a home server.',
      },
      {
        ru: 'Сделал Reflecsion — плагин Obsidian для локальной транскрипции.',
        en: 'Built Reflecsion — an Obsidian plugin for local transcription.',
      },
      {
        ru: 'Постоянно разбираю новые инструменты через практические задачи, а не только по курсам.',
        en: 'I keep learning new tools through practical tasks, not only through courses.',
      },
    ],
    stack: ['typescript', 'react', 'tailwindcss', 'vite', 'threejs', 'nodejs', 'nestjs', 'postgresql', 'docker', 'bun'],
  },
]

export const EDUCATION: EducationEntry[] = [
  {
    institution: { ru: 'Томский государственный университет', en: 'Tomsk State University' },
    degree: { ru: 'Высшее образование', en: 'Higher education' },
    program: { ru: 'Прикладная информатика', en: 'Applied Informatics' },
    start: 2023,
    end: 2027,
    status: { ru: '4 курс', en: '4th year' },
  },
]
