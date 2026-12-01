import { useLocation } from 'react-router'
import { Outlet } from 'react-router'
import clsx from 'clsx'
import Backdrop from '@/scene/Backdrop'
import { useT } from '@/lib/i18n'
import Header from './Header'
import Footer from './Footer'

/** Корневой лэйаут: фон общий для всех страниц, приглушается на страницах кейсов через sceneIntensity. */
export default function Layout() {
  const t = useT()
  const { pathname } = useLocation()
  const normalizedPath = pathname.replace(/\/+$/, '') || '/'
  const isCasePage = normalizedPath.startsWith('/work/')
  const isResumePage = normalizedPath === '/resume'
  const isMinimalPage = isCasePage || isResumePage

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:border focus:border-signal focus:bg-void focus:px-4 focus:py-2 focus:text-sm focus:text-ice"
      >
        {t.layout.skipToContent}
      </a>
      {!isResumePage && <Backdrop />}
      {/* pr-* резервирует место под навигацию-виджет (Header) у правого края,
          чтобы контент секций её не перекрывал на десктопе. */}
      <div className={clsx('relative flex min-h-dvh flex-col', !isMinimalPage && 'md:pr-40 lg:pr-48')}>
        {!isResumePage && <Header />}
        <main id="main" className="flex-1">
          <Outlet />
        </main>
        {!isResumePage && <Footer />}
      </div>
    </>
  )
}
