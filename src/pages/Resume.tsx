import { Link } from 'react-router'
import { ArrowLeft, Printer } from 'lucide-react'
import ExperienceItem from '@/components/ExperienceItem'
import PageMeta from '@/components/PageMeta'
import UtilityControls from '@/components/UtilityControls'
import { EMAIL, SOCIAL_LINKS } from '@/data/contact'
import { COMMERCIAL_EXPERIENCE, DEVELOPMENT_EXPERIENCE, EDUCATION } from '@/data/experience'
import { PROFILE } from '@/data/profile'
import { projects } from '@/data/projects'
import { SITE_NAME } from '@/data/site'
import { techLabelById } from '@/data/stack'
import { pick, useLocale, useT } from '@/lib/i18n'
import type { TechId } from '@/types/tech'

export default function Resume() {
  const locale = useLocale()
  const t = useT()

  const techIds = Array.from(
    new Set<TechId>([
      ...COMMERCIAL_EXPERIENCE.flatMap((entry) => entry.stack),
      ...DEVELOPMENT_EXPERIENCE.flatMap((entry) => entry.stack),
      ...projects.flatMap((project) => project.stack),
    ]),
  )

  return (
    <>
      <PageMeta
        title={`${t.resume.title} — ${pick(locale, SITE_NAME)}`}
        description={pick(locale, PROFILE.summary)}
        path="/resume/"
        noindex
      />

      <article className="resume mx-auto max-w-[860px] px-6 py-12 md:py-16 print:max-w-none print:p-0">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 print:hidden">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-haze transition-colors duration-150 ease-out hover:text-signal"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            {t.resume.backHome}
          </Link>
          <div className="flex flex-wrap items-center gap-4">
            <span className="mono hidden text-xs text-haze lg:inline">{t.resume.hint}</span>
            <UtilityControls />
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 border border-signal px-5 py-2.5 text-sm text-signal transition-colors duration-150 ease-out hover:bg-signal hover:text-void"
            >
              <Printer aria-hidden="true" className="size-4" />
              {t.resume.download}
            </button>
          </div>
        </div>

        <header className="border-b border-steel pb-8">
          <h1 className="text-3xl">{pick(locale, PROFILE.name)}</h1>
          <p className="mt-1 text-lg text-ice">{pick(locale, PROFILE.role)}</p>
          <p className="mono mt-3 text-sm text-haze">
            {pick(locale, PROFILE.location)} · {t.resume.experiencePrefix} {pick(locale, PROFILE.commercialExperience)}
          </p>
          <p className="mt-4 max-w-[72ch] text-ice">{pick(locale, PROFILE.summary)}</p>

          <h2 className="mt-8 text-sm text-haze">{t.resume.contacts}</h2>
          <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <li>
              <a href={`mailto:${EMAIL}`} className="text-ice underline-offset-4 hover:underline">
                {EMAIL}
              </a>
            </li>
            {SOCIAL_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ice underline-offset-4 hover:underline"
                >
                  {link.label}: {link.href.replace(/^https?:\/\//, '')}
                </a>
              </li>
            ))}
          </ul>
        </header>

        <section className="mt-10">
          <h2 className="text-xl">{t.experience.title}</h2>
          <h3 className="mt-6 text-lg">{t.experience.commercialTitle}</h3>
          <div className="mt-4 space-y-8">
            {COMMERCIAL_EXPERIENCE.map((entry) => (
              <ExperienceItem key={entry.id} entry={entry} />
            ))}
          </div>
          <h3 className="mt-8 text-lg">{t.experience.developmentTitle}</h3>
          <div className="mt-4 space-y-8">
            {DEVELOPMENT_EXPERIENCE.map((entry) => (
              <ExperienceItem key={entry.id} entry={entry} />
            ))}
          </div>
        </section>

        <section className="mt-10">
          <h2 className="text-xl">{t.experience.educationTitle}</h2>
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
                  <h3 className="text-lg text-ice">{pick(locale, entry.institution)}</h3>
                  <p className="mt-2 text-ice">
                    {pick(locale, entry.degree)}, {pick(locale, entry.program)}
                  </p>
                  <p className="mono mt-2 text-sm text-haze">{pick(locale, entry.status)}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <h2 className="text-xl">{t.resume.projects}</h2>
          <ul className="mt-6 space-y-4">
            {projects.map((project) => (
              <li key={project.slug} className="border-t border-steel pt-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg text-ice">{pick(locale, project.title)}</h3>
                  <span className="mono text-xs text-haze">{project.year}</span>
                </div>
                <p className="mt-1 text-sm text-haze">{pick(locale, project.tagline)}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="text-xl">{t.resume.technologies}</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {techIds.map((techId) => (
              <li key={techId} className="border border-steel px-2 py-1 text-xs text-haze">
                {techLabelById.get(techId) ?? techId}
              </li>
            ))}
          </ul>
        </section>
      </article>
    </>
  )
}
