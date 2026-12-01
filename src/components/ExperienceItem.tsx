import Tag from '@/components/Tag'
import { techLabelById } from '@/data/stack'
import { formatPeriod } from '@/lib/date'
import { pick, useLocale, useT } from '@/lib/i18n'
import type { ExperienceEntry } from '@/types/experience'

interface ExperienceItemProps {
  entry: ExperienceEntry
}

/** Одна запись опыта: период, роль, задачи и стек. Переиспользуется на главной и в резюме. */
export default function ExperienceItem({ entry }: ExperienceItemProps) {
  const locale = useLocale()
  const t = useT()

  return (
    <article className="grid gap-4 border-t border-steel pt-6 md:grid-cols-[180px_1fr] md:gap-8">
      <div className="mono text-xs text-haze md:text-sm">
        <p>{formatPeriod(entry.start, entry.end, Boolean(entry.current), locale, t.experience.present)}</p>
        <p className="mt-1">{pick(locale, entry.location)}</p>
      </div>
      <div>
        <h4 className="text-xl text-ice">{pick(locale, entry.role)}</h4>
        <p className="mt-2 max-w-[72ch] text-sm text-haze">{pick(locale, entry.summary)}</p>

        <h5 className="mt-5 text-sm text-haze">{t.experience.tasksTitle}</h5>
        <ul className="mt-2 max-w-[72ch] list-disc space-y-2 pl-5 text-ice marker:text-steel">
          {entry.tasks.map((task, index) => (
            <li key={index}>{pick(locale, task)}</li>
          ))}
        </ul>

        <ul className="mt-4 flex flex-wrap gap-2" aria-label={t.experience.stackTitle}>
          {entry.stack.map((techId) => (
            <li key={techId}>
              <Tag>{techLabelById.get(techId) ?? techId}</Tag>
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}
