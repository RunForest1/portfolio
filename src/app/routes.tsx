/* eslint-disable react-refresh/only-export-components -- модуль роутера экспортирует router, а не компонент; HMR для него не нужен. */
import { lazy, Suspense, type ReactNode } from 'react'
import { createBrowserRouter } from 'react-router'
import Home from '@/pages/Home'
import NotFound from '@/pages/NotFound'
import Layout from './Layout'

// Страницы кейса и резюме не нужны на первом экране главной: выносим их
// из основного чанка, чтобы initial JS оставался в бюджете.
const ProjectPage = lazy(() => import('@/pages/ProjectPage'))
const Resume = lazy(() => import('@/pages/Resume'))

function LazyRoute({ children }: { children: ReactNode }) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto min-h-dvh max-w-[1200px] px-6 pt-28 md:px-16" aria-busy="true">
          <div className="h-3 w-32 bg-steel/60" />
          <div className="mt-6 h-12 w-2/3 bg-steel/40" />
        </div>
      }
    >
      {children}
    </Suspense>
  )
}

// import.meta.env.BASE_URL зеркалит `base` из vite.config.ts ('/portfolio/' на
// GitHub Pages, '/' локально) — react-router ждёт basename без слэша в конце.
const routerBasename = import.meta.env.BASE_URL.replace(/\/$/, '')

export const router = createBrowserRouter(
  [
    {
      element: <Layout />,
      children: [
        { index: true, element: <Home /> },
        {
          path: 'work/:slug',
          element: (
            <LazyRoute>
              <ProjectPage />
            </LazyRoute>
          ),
        },
        {
          path: 'resume',
          element: (
            <LazyRoute>
              <Resume />
            </LazyRoute>
          ),
        },
        { path: '*', element: <NotFound /> },
      ],
    },
  ],
  { basename: routerBasename },
)
