/**
 * Единственная точка записи темы и языка в корневой элемент документа.
 * Вызывается из store до React-рендера, чтобы CSS-переменные уже были
 * актуальны, когда сцена читает цвет точек, и чтобы не было вспышки темы.
 */
export function applyTheme(theme: string): void {
  if (typeof document === 'undefined') return
  document.documentElement.dataset.theme = theme
}

export function applyLocale(locale: string): void {
  if (typeof document === 'undefined') return
  document.documentElement.lang = locale
}

/**
 * Единственная точка чтения CSS-токенов темы из JS/three.js-кода, где
 * хардкод hex запрещён (CLAUDE.md, раздел 5). Значение берётся из
 * фактического `@theme` в global.css, а не дублируется руками.
 */
export function readCssVar(name: string, fallback: string): string {
  if (typeof document === 'undefined') return fallback
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim()
  return value || fallback
}
