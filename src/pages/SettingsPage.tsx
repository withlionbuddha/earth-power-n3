import { useLocale } from '../i18n/context'
import type { ThemeId } from '../types/navigation'
import { themes } from '../config/themes'
export default function SettingsPage({ theme, onThemeChange }: { theme: ThemeId; onThemeChange: (t: ThemeId) => void }) {
  const { t } = useLocale()
return <>
    <div className="page-overline"><span>{t("WORKSPACE PREFERENCES")}</span><span className="quiet-status">{t("PERSONALIZE")}</span></div>
    <h2 className="section-title">{t("Make it")}<br/><em>{t("your own.")}</em></h2><p className="section-subtitle">{t("A few details to shape your everyday flow.")}</p>
    <div className="theme-heading">{t("Choose a design theme")} <span>{t("LIVE PREVIEW")}</span></div>
    <div className="theme-grid" role="group" aria-label={t("Design themes")}>
      {themes.map(option => <button type="button" key={option.id} className={'theme-option' + (theme === option.id ? ' selected' : '')} aria-pressed={theme === option.id} onClick={() => onThemeChange(option.id)}>
        <span className="theme-swatch" style={{ background: option.swatch }} aria-hidden="true" />
        <span className="theme-text"><strong>{t(option.name)}</strong><small>{t(option.description)}</small></span>
        <span className="theme-check" aria-hidden="true">{theme === option.id ? '✓' : '○'}</span>
      </button>)}
    </div>
    <p className="demo-caption">{t("The selected theme is saved in this browser. Other settings are a preview.")}</p>
  </>
}
