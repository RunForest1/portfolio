import type { LocalizedText } from './i18n'
import type { TechId } from './tech'

export interface ExperienceEntry {
  id: string
  role: LocalizedText
  location: LocalizedText
  /** Месяц в формате YYYY-MM или просто год для самостоятельной практики. */
  start: string
  end?: string
  current?: boolean
  summary: LocalizedText
  tasks: LocalizedText[]
  stack: TechId[]
}

export interface EducationEntry {
  institution: LocalizedText
  degree: LocalizedText
  program: LocalizedText
  start: number
  end: number
  status: LocalizedText
}
