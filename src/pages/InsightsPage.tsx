import { number, weekday } from '../i18n/locales'
import { useLocale } from '../i18n/context'
export default function InsightsPage() {
  const { t, locale } = useLocale()
return <>
    <div className="page-overline"><span>{t("YOUR WORK, IN PERSPECTIVE")}</span><span className="quiet-status">{t("SAMPLE DATA")}</span></div>
    <h2 className="section-title">{t("Notice the")}<br/><em>{t("small patterns.")}</em></h2><p className="section-subtitle">{t("A snapshot of ideas and activity, at a glance.")}</p>
    <div className="metric-grid"><div><small>{t("PROJECTS")}</small><strong>{number(locale, 8)}</strong><span>{t("Current workspace")}</span></div><div><small>{t("EXPLORATIONS")}</small><strong>{number(locale, 24)}</strong><span>{t("Ideas in progress")}</span></div><div><small>{t("COLLECTIONS")}</small><strong>{number(locale, 6)}</strong><span>{t("Useful references")}</span></div></div>
    <div className="chart"><div className="chart-top"><strong>{t("Creative momentum")}</strong><small>{t("LAST 7 DAYS")}</small></div><div className="bars">{[49,72,61,89,64,95,77].map((v, i) => <div key={i}><span style={{ height: v + '%' }}/><small>{weekday(locale, i)}</small></div>)}</div></div>
  </>

}
