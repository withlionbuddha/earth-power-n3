import { useLocale } from '../i18n/context'
import { locales } from '../i18n/locales'
export default function LanguageSelect() {
  const { locale, setLocale, t } = useLocale()
  return <select className="language-select" aria-label={t('Language')} value={locale}
    onChange={event => {
      const option = locales.find(item => item.id === event.currentTarget.value)
      if (option) setLocale(option.id)
    }}>
    {locales.map(item => <option key={item.id} value={item.id} lang={item.id}>{item.label}</option>)}
  </select>
}
