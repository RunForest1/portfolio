import Button from '@/components/Button'
import { PROFILE } from '@/data/profile'
import { withBase } from '@/lib/assetUrl'
import { pick, useLocale, useT } from '@/lib/i18n'

/**
 * Первый экран — резюме: имя, роль, коммерческий и самостоятельный опыт,
 * быстрые ссылки. 3D-фон уже виден к моменту монтирования (Backdrop живёт
 * в Layout и рендерится раньше), поэтому здесь проявляется только контент.
 */
export default function Hero() {
  const t = useT()
  const locale = useLocale()

  return (
    <section aria-labelledby="hero-heading" className="flex min-h-dvh flex-col justify-center px-6 py-24 md:px-16">
      <div className="animate-hero-in mx-auto w-full max-w-[1200px]">
        <p className="mono text-sm text-haze">{pick(locale, PROFILE.role)}</p>
        <h1 id="hero-heading" className="mt-3 text-4xl">
          {pick(locale, PROFILE.name)}
        </h1>
        <p className="mt-5 max-w-[56ch] text-lg text-ice">{pick(locale, PROFILE.summary)}</p>

        <dl className="mono mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm text-haze">
          <div>
            <dt>{t.hero.experienceLabel}</dt>
            <dd className="mt-1 text-ice">{pick(locale, PROFILE.commercialExperience)}</dd>
          </div>
          <div>
            <dt>{t.hero.locationLabel}</dt>
            <dd className="mt-1 text-ice">{pick(locale, PROFILE.location)}</dd>
          </div>
          <div>
            <dt>{t.hero.developmentLabel}</dt>
            <dd className="mt-1 text-ice">
              {t.hero.since} {PROFILE.developmentSince}
            </dd>
          </div>
        </dl>

        <div className="mt-10 flex flex-wrap gap-4">
          <Button href="#work" variant="primary">
            {t.nav.projects}
          </Button>
          <Button href="#contact" variant="secondary">
            {t.hero.contactCta}
          </Button>
          <Button href={withBase('/resume/')} variant="secondary">
            {t.hero.resumeCta}
          </Button>
        </div>
      </div>
    </section>
  )
}
