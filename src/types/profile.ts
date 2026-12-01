import type { LocalizedText } from './i18n'

/** Данные шапки-резюме: имя, роль и краткая сводка. */
export interface Profile {
  name: LocalizedText
  role: LocalizedText
  location: LocalizedText
  commercialExperience: LocalizedText
  /** Месяц начала коммерческой работы в формате YYYY-MM. */
  commercialSince: string
  developmentSince: number
  summary: LocalizedText
}
