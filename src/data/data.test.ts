import { describe, expect, it } from 'vitest'
import { EDUCATION, COMMERCIAL_EXPERIENCE, DEVELOPMENT_EXPERIENCE } from './experience'
import { PROFILE } from './profile'
import { projects } from './projects'
import { stack } from './stack'

describe('portfolio data', () => {
  it('содержит уникальные slug', () => {
    const slugs = projects.map((project) => project.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
  })

  it('держит tagline в лимите 90 символов на обоих языках', () => {
    for (const project of projects) {
      expect(project.tagline.ru.length, `${project.slug} ru`).toBeLessThanOrEqual(90)
      expect(project.tagline.en.length, `${project.slug} en`).toBeLessThanOrEqual(90)
    }
  })

  it('заполняет обязательный контент проекта на ru и en', () => {
    for (const project of projects) {
      expect(project.title.ru).not.toBe('')
      expect(project.title.en).not.toBe('')
      expect(project.role.ru).not.toBe('')
      expect(project.role.en).not.toBe('')
      expect(project.highlights.length).toBeGreaterThanOrEqual(2)
      expect(project.highlights.length).toBeLessThanOrEqual(4)
      expect(project.cover.alt.ru).not.toBe('')
      expect(project.cover.alt.en).not.toBe('')

      for (const techId of project.stack) {
        expect(stack.some((tech) => tech.id === techId), `${project.slug}: ${techId}`).toBe(true)
      }

      if (project.case) {
        expect(project.case.gallery.length).toBeGreaterThanOrEqual(2)
        expect(project.case.gallery.length).toBeLessThanOrEqual(6)
        for (const image of project.case.gallery) {
          expect(image.alt.ru).not.toBe('')
          expect(image.alt.en).not.toBe('')
          expect(image.width).toBeGreaterThan(0)
          expect(image.height).toBeGreaterThan(0)
        }
      }
    }
  })

  it('описывает коммерческий опыт и образование без противоречий', () => {
    expect(COMMERCIAL_EXPERIENCE.length).toBeGreaterThan(0)
    expect(COMMERCIAL_EXPERIENCE[0].start).toBe(PROFILE.commercialSince)
    expect(COMMERCIAL_EXPERIENCE[0].current).toBe(true)

    for (const entry of [...COMMERCIAL_EXPERIENCE, ...DEVELOPMENT_EXPERIENCE]) {
      expect(entry.tasks.length).toBeGreaterThanOrEqual(3)
      expect(entry.summary.ru).not.toBe('')
      expect(entry.summary.en).not.toBe('')
    }

    for (const entry of EDUCATION) {
      expect(entry.start).toBeLessThanOrEqual(entry.end)
      expect(entry.institution.ru).not.toBe('')
      expect(entry.institution.en).not.toBe('')
    }
  })
})
