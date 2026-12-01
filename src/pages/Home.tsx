import { useMemo } from 'react'
import Hero from '@/sections/Hero'
import Experience from '@/sections/Experience'
import Contact from '@/sections/Contact'
import Work from '@/sections/Work'
import PageMeta from '@/components/PageMeta'
import JsonLd from '@/components/JsonLd'
import { EMAIL, SOCIAL_LINKS } from '@/data/contact'
import { EDUCATION } from '@/data/experience'
import { PROFILE } from '@/data/profile'
import { JOB_TITLE, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/data/site'
import { pick, useLocale } from '@/lib/i18n'

export default function Home() {
  const locale = useLocale()

  const personLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: pick(locale, SITE_NAME),
      url: SITE_URL,
      jobTitle: pick(locale, JOB_TITLE),
      email: `mailto:${EMAIL}`,
      address: { '@type': 'PostalAddress', addressLocality: pick(locale, PROFILE.location) },
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: pick(locale, EDUCATION[0].institution),
      },
      sameAs: SOCIAL_LINKS.map((link) => link.href),
    }),
    [locale],
  )

  return (
    <>
      <PageMeta
        title={`${pick(locale, SITE_NAME)} — ${pick(locale, JOB_TITLE)}`}
        description={pick(locale, SITE_DESCRIPTION)}
        path="/"
      />
      <JsonLd data={personLd} />
      <Hero />
      <Experience />
      <Contact />
      <Work />
    </>
  )
}
