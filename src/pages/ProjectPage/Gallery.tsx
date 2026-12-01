import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { withBase, withBaseSrcSet } from '@/lib/assetUrl'
import { pick, useLocale, useT } from '@/lib/i18n'
import type { Image } from '@/types/project'

interface GalleryProps {
  images: Image[]
}

const ICON_BUTTON_CLASSES =
  'border border-steel bg-void/80 p-2 text-haze transition-colors duration-150 ease-out hover:border-signal hover:text-ice'

/**
 * Галерея с лайтбоксом на нативном <dialog>: он сам удерживает фокус внутри,
 * помечает фон инертным и закрывается по Esc. Фокус возвращается на
 * миниатюру, стрелки переключают кадры.
 */
export default function Gallery({ images }: GalleryProps) {
  const locale = useLocale()
  const t = useT()
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([])
  const dialogRef = useRef<HTMLDialogElement>(null)

  function close() {
    const index = openIndex
    setOpenIndex(null)
    if (index !== null) triggerRefs.current[index]?.focus()
  }

  function step(delta: number) {
    setOpenIndex((current) => (current === null ? current : (current + delta + images.length) % images.length))
  }

  useEffect(() => {
    const dialog = dialogRef.current
    if (openIndex === null || !dialog) return

    if (!dialog.open) dialog.showModal()
    dialog.focus()

    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = originalOverflow
      if (dialog.open) dialog.close()
    }
  }, [openIndex])

  if (images.length === 0) return null

  const openImage = openIndex !== null ? images[openIndex] : null

  return (
    <>
      <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3" aria-label={t.project.galleryAriaLabel}>
        {images.map((image, index) => (
          <li key={image.src}>
            <button
              type="button"
              ref={(el) => {
                triggerRefs.current[index] = el
              }}
              onClick={() => setOpenIndex(index)}
              className="block w-full border border-steel transition-colors duration-150 ease-out hover:border-signal"
            >
              <img
                src={withBase(image.src)}
                srcSet={image.srcSet ? withBaseSrcSet(image.srcSet) : undefined}
                sizes="(min-width: 640px) 33vw, 50vw"
                alt={pick(locale, image.alt)}
                width={image.width}
                height={image.height}
                loading="lazy"
                decoding="async"
                className="aspect-[8/5] w-full object-cover"
              />
            </button>
          </li>
        ))}
      </ul>

      {openImage && (
        // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- <dialog> is the interactive modal itself; Esc is handled via onCancel, arrows via onKeyDown.
        <dialog
          ref={dialogRef}
          aria-label={t.project.lightboxAriaLabel}
          tabIndex={-1}
          onCancel={(event) => {
            event.preventDefault()
            close()
          }}
          onKeyDown={(event) => {
            if (event.key === 'ArrowRight') {
              event.preventDefault()
              step(1)
            } else if (event.key === 'ArrowLeft') {
              event.preventDefault()
              step(-1)
            }
          }}
          onClick={(event) => {
            if (event.target === event.currentTarget) close()
          }}
          className="fixed inset-0 m-0 flex h-full max-h-none w-full max-w-none items-center justify-center border-0 bg-transparent p-6 backdrop:bg-void/90"
        >
          <button
            type="button"
            onClick={close}
            aria-label={t.project.close}
            className={`${ICON_BUTTON_CLASSES} absolute right-6 top-6`}
          >
            <X aria-hidden="true" className="size-5" />
          </button>

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label={t.project.prevImage}
                className={`${ICON_BUTTON_CLASSES} absolute left-6 top-1/2 -translate-y-1/2`}
              >
                <ChevronLeft aria-hidden="true" className="size-5" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label={t.project.nextImage}
                className={`${ICON_BUTTON_CLASSES} absolute right-6 top-1/2 -translate-y-1/2`}
              >
                <ChevronRight aria-hidden="true" className="size-5" />
              </button>
            </>
          )}

          <img
            src={withBase(openImage.src)}
            srcSet={openImage.srcSet ? withBaseSrcSet(openImage.srcSet) : undefined}
            sizes="100vw"
            alt={pick(locale, openImage.alt)}
            width={openImage.width}
            height={openImage.height}
            className="max-h-full max-w-full object-contain"
          />
        </dialog>
      )}
    </>
  )
}
