import { useEffect } from 'react'
import { removeMeta, upsertLink, upsertMeta } from '@/lib/documentHead'
import { SITE_NAME, SITE_URL } from '@/data/site'
import { pick, useLocale } from '@/lib/i18n'

interface PageMetaProps {
  title: string
  description: string
  /** Путь без домена, начинается с "/" (или "/" для главной) — идёт в canonical и og:url. */
  path: string
  /** Абсолютный URL картинки; по умолчанию — общая OG-картинка сайта. */
  image?: string
  /** Страницы вроде 404 и резюме не должны попадать в индекс. */
  noindex?: boolean
}

/**
 * Заголовок вкладки, description, canonical и Open Graph — на страницу.
 * Соцсети (Facebook/Telegram/LinkedIn-превью) не выполняют JS и увидят только
 * статичные теги из index.html и пост-билд страниц кейсов.
 */
export default function PageMeta({ title, description, path, image, noindex = false }: PageMetaProps) {
  const locale = useLocale()

  useEffect(() => {
    const url = `${SITE_URL}${path}`
    const ogImage = image ?? `${SITE_URL}/og-image.png`

    document.title = title
    upsertMeta('name', 'description', description)
    upsertLink('canonical', url)
    upsertMeta('property', 'og:site_name', pick(locale, SITE_NAME))
    upsertMeta('property', 'og:title', title)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:url', url)
    upsertMeta('property', 'og:image', ogImage)
    upsertMeta('property', 'og:type', path === '/' ? 'website' : 'article')
    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', title)
    upsertMeta('name', 'twitter:description', description)
    upsertMeta('name', 'twitter:image', ogImage)

    if (noindex) {
      upsertMeta('name', 'robots', 'noindex, nofollow')
    } else {
      removeMeta('name', 'robots')
    }
  }, [title, description, path, image, noindex, locale])

  return null
}
