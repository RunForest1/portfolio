import type { Locale } from '@/types/i18n'

const FORMATTERS: Record<Locale, Intl.DateTimeFormat> = {
  ru: new Intl.DateTimeFormat('ru', { day: 'numeric', month: 'short', year: 'numeric' }),
  en: new Intl.DateTimeFormat('en', { day: 'numeric', month: 'short', year: 'numeric' }),
}

const MONTH_FORMATTERS: Record<Locale, Intl.DateTimeFormat> = {
  ru: new Intl.DateTimeFormat('ru', { month: 'long', year: 'numeric' }),
  en: new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric' }),
}

/** Короткая дата для машинных данных (дата коммита и т.п.) — см. CLAUDE.md, раздел 5. */
export function formatShortDate(iso: string, locale: Locale): string {
  return FORMATTERS[locale].format(new Date(iso))
}

/** «ноябрь 2025 г.» для периодов опыта; голый год оставляем как есть. */
export function formatMonthYear(value: string, locale: Locale): string {
  if (!/^\d{4}-\d{2}$/.test(value)) return value
  return MONTH_FORMATTERS[locale].format(new Date(`${value}-01T00:00:00`))
}

export function formatPeriod(
  start: string,
  end: string | undefined,
  current: boolean,
  locale: Locale,
  presentLabel: string,
): string {
  return `${formatMonthYear(start, locale)} — ${current ? presentLabel : end ? formatMonthYear(end, locale) : ''}`
}
