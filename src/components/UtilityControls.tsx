import { Moon, Sun } from 'lucide-react'
import clsx from 'clsx'
import GithubMark from '@/components/GithubMark'
import { GITHUB_URL } from '@/data/contact'
import { useLocale, useT } from '@/lib/i18n'
import { useUIStore } from '@/app/store'

function ThemeButton() {
  const theme = useUIStore((state) => state.theme)
  const toggleTheme = useUIStore((state) => state.toggleTheme)
  const t = useT()

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={theme === 'dark' ? t.header.switchToLight : t.header.switchToDark}
      className="flex size-10 items-center justify-center border border-steel text-haze transition-colors duration-150 ease-out hover:border-signal hover:text-ice"
    >
      {theme === 'dark' ? (
        <Sun aria-hidden="true" className="size-4" />
      ) : (
        <Moon aria-hidden="true" className="size-4" />
      )}
    </button>
  )
}

function LocaleButton() {
  const locale = useLocale()
  const toggleLocale = useUIStore((state) => state.toggleLocale)
  const t = useT()

  return (
    <button
      type="button"
      onClick={toggleLocale}
      aria-label={t.header.switchLanguage}
      className="mono flex size-10 items-center justify-center border border-steel text-sm text-haze transition-colors duration-150 ease-out hover:border-signal hover:text-ice"
    >
      {locale === 'ru' ? 'EN' : 'RU'}
    </button>
  )
}

function GithubLink({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <a
      href={GITHUB_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="GitHub"
      onClick={onNavigate}
      className="flex size-10 items-center justify-center border border-steel text-haze transition-colors duration-150 ease-out hover:border-signal hover:text-signal"
    >
      <GithubMark className="size-5" />
    </a>
  )
}

interface UtilityControlsProps {
  className?: string
  onNavigate?: () => void
}

/** Тема, язык и GitHub — одинаковый набор на главной, кейсах и в резюме. */
export default function UtilityControls({ className, onNavigate }: UtilityControlsProps) {
  return (
    <div className={clsx('flex items-center gap-3', className)}>
      <ThemeButton />
      <LocaleButton />
      <GithubLink onNavigate={onNavigate} />
    </div>
  )
}
