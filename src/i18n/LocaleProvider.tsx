import { useEffect, useState, type ReactNode } from 'react'
import { LocaleContext } from './context'
import { detectLocale, localeKey, locales, translate, type Locale } from './locales'
function initialLocale(): Locale {
  try {
    const saved = localStorage.getItem(localeKey)
    const supported = locales.find(item => item.id === saved)
    if (supported) return supported.id
  } catch { /* Browser storage may be disabled. */ }
  return detectLocale(navigator.languages.length ? navigator.languages : [navigator.language])
}
export default function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState(initialLocale)
  useEffect(() => {
    document.documentElement.lang = locale
    try { localStorage.setItem(localeKey, locale) } catch { /* Keep the current tab usable. */ }
  }, [locale])
  return <LocaleContext.Provider value={{ locale, setLocale, t: text => translate(locale, text) }}>{children}</LocaleContext.Provider>
}
