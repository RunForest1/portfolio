// Пост-билд: GitHub Pages отдаёт один и тот же index.html на любой SPA-маршрут,
// поэтому соцсети и краулеры без JS видят мета главной на страницах кейсов.
// Генерируем для каждого кейса и резюме отдельный index.html с корректными
// title/description/canonical/OG/JSON-LD. Сами страницы остаются клиентскими.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { projects } from '../src/data/projects.ts'
import { PROFILE } from '../src/data/profile.ts'
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '../src/data/site.ts'

const rootDir = path.dirname(fileURLToPath(import.meta.url))
const distDir = path.join(rootDir, '..', 'dist')
const templatePath = path.join(distDir, 'index.html')
const basePath = new URL(SITE_URL).pathname.replace(/\/$/, '')

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

function setTitle(html, title) {
  return html.replace(/<title>.*?<\/title>/, `<title>${escapeHtml(title)}</title>`)
}

function setMeta(html, attr, key, content) {
  const pattern = new RegExp(`<meta ${attr}="${key}" content="[^"]*"\\s*/>`)
  const tag = `<meta ${attr}="${key}" content="${escapeHtml(content)}" />`
  if (pattern.test(html)) return html.replace(pattern, tag)
  return html.replace('</head>', `    ${tag}\n  </head>`)
}

function setCanonical(html, url) {
  const pattern = /<link rel="canonical" href="[^"]*"\s*\/>/
  const tag = `<link rel="canonical" href="${escapeHtml(url)}" />`
  if (pattern.test(html)) return html.replace(pattern, tag)
  return html.replace('</head>', `    ${tag}\n  </head>`)
}

function addJsonLd(html, data) {
  const json = JSON.stringify(data).replaceAll('<', '\\u003c')
  return html.replace(
    '</head>',
    `    <script type="application/ld+json">${json}</script>\n  </head>`,
  )
}

function renderPage(template, { title, description, url, image, type, noindex = false, jsonLd }) {
  let html = setTitle(template, title)
  html = setMeta(html, 'name', 'description', description)
  html = setCanonical(html, url)
  html = setMeta(html, 'property', 'og:site_name', SITE_NAME.ru)
  html = setMeta(html, 'property', 'og:type', type)
  html = setMeta(html, 'property', 'og:title', title)
  html = setMeta(html, 'property', 'og:description', description)
  html = setMeta(html, 'property', 'og:url', url)
  html = setMeta(html, 'property', 'og:image', image)
  html = setMeta(html, 'name', 'twitter:card', 'summary_large_image')
  html = setMeta(html, 'name', 'twitter:title', title)
  html = setMeta(html, 'name', 'twitter:description', description)
  html = setMeta(html, 'name', 'twitter:image', image)

  if (noindex) {
    html = setMeta(html, 'name', 'robots', 'noindex, nofollow')
  }

  if (jsonLd) html = addJsonLd(html, jsonLd)
  return html
}

function writePage(routePath, html) {
  const directory = path.join(distDir, ...routePath.split('/').filter(Boolean))
  mkdirSync(directory, { recursive: true })
  writeFileSync(path.join(directory, 'index.html'), html)
}

const template = readFileSync(templatePath, 'utf8')
let pages = 0

for (const project of projects) {
  if (!project.case) continue

  const url = `${SITE_URL}/work/${project.slug}/`
  const image = `${SITE_URL}${project.ogImage ?? project.cover.src}`
  const title = `${project.title.ru} — ${SITE_NAME.ru}`

  writePage(
    `/work/${project.slug}/`,
    renderPage(template, {
      title,
      description: project.tagline.ru,
      url,
      image,
      type: 'article',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        name: project.title.ru,
        description: project.tagline.ru,
        url,
        image,
        dateCreated: String(project.year),
        keywords: project.stack.join(', '),
        author: { '@type': 'Person', name: SITE_NAME.ru, url: SITE_URL },
      },
    }),
  )
  pages += 1
}

writePage(
  '/resume/',
  renderPage(template, {
    title: `Резюме — ${SITE_NAME.ru}`,
    description: PROFILE.summary.ru || SITE_DESCRIPTION.ru,
    url: `${SITE_URL}/resume/`,
    image: `${SITE_URL}/og-image.png`,
    type: 'website',
    noindex: true,
  }),
)
pages += 1

console.log(`generate-static-pages: ${pages} HTML-страниц (${basePath || '/'})`)
