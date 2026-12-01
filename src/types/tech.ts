export type TechCategory = 'frontend' | 'backend' | 'infra' | 'tooling'

/** Идентификаторы технологий — только они используются в `Project.stack`, свободный текст запрещён. */
export type TechId =
  | 'react'
  | 'typescript'
  | 'tailwindcss'
  | 'mui'
  | 'threejs'
  | 'zustand'
  | 'react-router'
  | 'html'
  | 'css'
  | 'javascript'
  | 'scss'
  | 'bootstrap'
  | 'nodejs'
  | 'nestjs'
  | 'express'
  | 'websocket'
  | 'grammy'
  | 'postgresql'
  | 'prisma'
  | 'drizzle'
  | 'bun'
  | 'docker'
  | 'bitrix'
  | 'php'
  | 'jenkins'
  | 'grafana'
  | 'prometheus'
  | 'linux'
  | 'vite'
  | 'vitest'
  | 'storybook'
  | 'claude'
  | 'codex'
  | 'zed'

export interface Tech {
  id: TechId
  label: string
  category: TechCategory
}
