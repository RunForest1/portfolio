import Section from '@/components/Section'
import Button from '@/components/Button'
import { AVAILABILITY_LABEL, EMAIL, SOCIAL_LINKS } from '@/data/contact'
import { PROFILE } from '@/data/profile'
import { pick, useLocale, useT } from '@/lib/i18n'
import EmailCopyButton from './EmailCopyButton'

/**
 * Email с копированием, ссылки на профили и плашка доступности — форму не
 * добавляем, пока нет обработчика (CLAUDE.md, раздел 9, итерация 4).
 */
export default function Contact() {
  const locale = useLocale()
  const t = useT()

  return (
    <Section id="contact" title={t.nav.contact}>
      <div className="mt-4 inline-flex items-center gap-2 border border-signal px-3 py-1.5 text-xs text-signal">
        <span aria-hidden="true" className="size-1.5 rounded-full bg-signal" />
        {pick(locale, AVAILABILITY_LABEL)}
      </div>

      <p className="mono mt-3 text-sm text-haze">{pick(locale, PROFILE.location)}</p>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <EmailCopyButton email={EMAIL} />
        {SOCIAL_LINKS.map((link) => (
          <Button key={link.id} href={link.href} target="_blank" rel="noopener noreferrer" variant="secondary">
            {link.label}
          </Button>
        ))}
      </div>
    </Section>
  )
}
