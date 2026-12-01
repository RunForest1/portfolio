import type { Image } from '@/types/project'
import type { LocalizedText } from '@/types/i18n'

/**
 * Скриншоты кейса лежат в `public/gallery/<slug>/<файл>` — одна папка на
 * проект, имя папки совпадает со `slug`. Для PNG рядом генерируются WebP-
 * варианты 640/1280/исходная ширина: карточки и галерея отдают `srcSet`,
 * поэтому тяжёлый оригинал скачивается только на больших экранах.
 */
export function galleryImage(slug: string, file: string, width: number, height: number, alt: LocalizedText): Image {
  const stem = file.replace(/\.[^.]+$/, '')
  const extension = file.split('.').pop()?.toLowerCase()
  const srcSet =
    extension === 'png' && width > 1280
      ? [640, 1280, width]
          .map((variantWidth) => `/gallery/${slug}/${stem}-${variantWidth}.webp ${variantWidth}w`)
          .join(', ')
      : undefined

  return { src: `/gallery/${slug}/${file}`, srcSet, width, height, alt }
}
