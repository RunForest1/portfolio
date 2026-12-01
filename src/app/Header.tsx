import { useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router'
import { Menu, X } from 'lucide-react'
import Logo from '@/components/Logo'
import Button from '@/components/Button'
import UtilityControls from '@/components/UtilityControls'
import { useT } from '@/lib/i18n'
import { useUIStore } from './store'

/**
 * Навигация — вертикальный виджет у правого края экрана, а не привычный
 * верхний бар (по решению владельца). На мобильном сворачивается в кнопку
 * с выпадающей панелью — те же ссылки, чтобы не дублировать разметку.
 *
 * На страницах кейсов якорных секций нет, поэтому вместо виджета
 * показываем компактную панель: домой, тема, язык, GitHub.
 */
export default function Header() {
  const menuOpen = useUIStore((state) => state.menuOpen)
  const setMenuOpen = useUIStore((state) => state.setMenuOpen)
  const t = useT()
  const { pathname } = useLocation()
  const normalizedPath = pathname.replace(/\/+$/, '') || '/'
  const toggleButtonRef = useRef<HTMLButtonElement>(null)
  const isUtilityPage = normalizedPath !== '/'

  const navLinks = [
    { href: '#experience', label: t.nav.experience },
    { href: '#contact', label: t.nav.contact },
    { href: '#work', label: t.nav.projects },
  ]

  // Клик по лого: если уже на главной, Link на тот же "/" не пересоздаёт
  // страницу и не сбрасывает скролл сам — прокручиваем наверх вручную.
  function handleLogoClick() {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' })
  }

  useEffect(() => {
    if (!menuOpen) return

    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      setMenuOpen(false)
      toggleButtonRef.current?.focus()
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [menuOpen, setMenuOpen])

  if (isUtilityPage) {
    return (
      <header className="print:hidden">
        <div className="fixed top-4 right-4 z-40 flex items-center gap-1 border border-steel bg-void p-1 md:top-6 md:right-6">
          <Link
            to="/"
            aria-label={t.header.homeLabel}
            onClick={handleLogoClick}
            className="flex size-10 items-center justify-center text-ice transition-colors duration-150 ease-out hover:text-signal"
          >
            <Logo className="size-7" />
          </Link>
          <UtilityControls />
        </div>
      </header>
    )
  }

  return (
    <header className="print:hidden">
      <nav
        aria-label={t.header.mainNav}
        className="fixed top-1/2 right-6 z-40 hidden w-36 -translate-y-1/2 flex-col items-stretch gap-4 border-r border-steel pr-6 md:right-10 md:flex"
      >
        <Link to="/" aria-label={t.header.homeLabel} onClick={handleLogoClick} className="mb-2 self-end">
          <Logo className="size-10" />
        </Link>
        {navLinks.map((item) => (
          <Button key={item.href} href={item.href} variant="secondary" className="w-full justify-center">
            {item.label}
          </Button>
        ))}
        <UtilityControls className="mt-2 justify-end" />
      </nav>

      <div className="fixed top-4 right-4 z-40 md:hidden">
        <button
          ref={toggleButtonRef}
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-panel"
          aria-label={menuOpen ? t.header.closeMenu : t.header.openMenu}
          className="flex size-10 items-center justify-center border border-steel bg-void text-ice transition-colors duration-150 ease-out hover:border-signal"
        >
          {menuOpen ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
        </button>

        {menuOpen && (
          <nav
            id="mobile-nav-panel"
            aria-label={t.header.mainNav}
            className="mt-3 flex flex-col items-stretch gap-3 border border-steel bg-hull px-5 py-4"
          >
            {navLinks.map((item) => (
              <Button
                key={item.href}
                href={item.href}
                variant="secondary"
                className="w-full justify-center"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Button>
            ))}
            <UtilityControls className="mt-1 w-full justify-end" onNavigate={() => setMenuOpen(false)} />
          </nav>
        )}
      </div>
    </header>
  )
}
