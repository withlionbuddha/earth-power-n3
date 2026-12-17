import { createContext, useContext } from 'react'
import type { Locale } from './locales'
type LocaleContextValue = { locale: Locale; setLocale: (locale: Locale) => void; t: (text: string) => string }
export const LocaleContext = createContext<LocaleContextValue>({ locale:'en', setLocale:() => {}, t:text => text })
export function useLocale() { return useContext(LocaleContext) }
