import Section from '@/components/Section'
import ExperienceItem from '@/components/ExperienceItem'
import { COMMERCIAL_EXPERIENCE, DEVELOPMENT_EXPERIENCE, EDUCATION } from '@/data/experience'
import { pick, useLocale, useT } from '@/lib/i18n'

/**
 * Опыт в формате резюме: сначала коммерческая работа и задачи в компании,
 * затем самостоятельная разработка и образование. Название компании не
 * публикуется — только город и период.
 */
export default function Experience() {
  const locale = useLocale()
  const t = useT()

  return (
    <Section id="experience" title={t.experience.title}>
      <h3 className="mt-8 text-xl">{t.experience.commercialTitle}</h3>
      <div className="mt-6 space-y-8">
        {COMMERCIAL_EXPERIENCE.map((entry) => (
          <ExperienceItem key={entry.id} entry={entry} />
        ))}
      </div>

      <h3 className="mt-16 text-xl">{t.experience.developmentTitle}</h3>
      <div className="mt-6 space-y-8">
        {DEVELOPMENT_EXPERIENCE.map((entry) => (
          <ExperienceItem key={entry.id} entry={entry} />
        ))}
      </div>

      <h3 className="mt-16 text-xl">{t.experience.educationTitle}</h3>
      <div className="mt-6 space-y-8">
        {EDUCATION.map((entry) => (
          <article
            key={`${entry.institution.ru}-${entry.start}`}
            className="grid gap-4 border-t border-steel pt-6 md:grid-cols-[180px_1fr] md:gap-8"
          >
            <p className="mono text-xs text-haze md:text-sm">
              {entry.start} — {entry.end}
            </p>
            <div>
              <h4 className="text-xl text-ice">{pick(locale, entry.institution)}</h4>
              <p className="mt-2 text-ice">
                {pick(locale, entry.degree)}, {pick(locale, entry.program)}
              </p>
              <p className="mono mt-2 text-sm text-haze">{pick(locale, entry.status)}</p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
