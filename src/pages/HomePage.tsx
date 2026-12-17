import { useLocale } from '../i18n/context'
import type { PageId } from '../types/navigation'
export default function HomePage({ navigate }: { navigate: (p: PageId) => void }) {
  const { t } = useLocale()
return <>
    <div className="page-overline"><span>{t("AN INVITATION TO EXPLORE")}</span><span className="quiet-status">● &nbsp; {t("SPACE READY")}</span></div>
    <div className="home-intro"><div className="asterisk">✳</div><h2>{t("Where curiosity")}<br/><em>{t("finds direction.")}</em></h2>
      <p>{t("A place to think, make, collect, and see ideas from a different angle. Begin anywhere.")}</p>
      <button className="action" onClick={() => navigate('studio')}>{t("Explore AI Studio")} <span>↗</span></button>
    </div>
    <div className="cards">
      <button onClick={() => navigate('studio')}><small>{t("01 / CREATE")}</small><b>↗</b><strong>{t("Think freely.")}</strong><span>{t("Build on a new idea.")}</span></button>
      <button onClick={() => navigate('library')}><small>{t("02 / COLLECT")}</small><b>↗</b><strong>{t("Stay curious.")}</strong><span>{t("Save what inspires you.")}</span></button>
      <button onClick={() => navigate('insights')}><small>{t("03 / EXPLORE")}</small><b>↗</b><strong>{t("Look closer.")}</strong><span>{t("Discover new patterns.")}</span></button>
    </div>
  </>

}
