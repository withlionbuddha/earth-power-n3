import { useLocale } from '../i18n/context'
import { useState } from 'react'
import { sampleFiles } from '../services/api'
export default function LibraryPage() {
  const { t } = useLocale()
  const [search, setSearch] = useState('')
return <>
    <div className="page-overline"><span>{t("YOUR COLLECTION")}</span><span className="quiet-status">{t("SAMPLE CONTENT")}</span></div>
    <h2 className="section-title">{t("Everything worth")}<br/><em>{t("keeping.")}</em></h2><p className="section-subtitle">{t("Notes, documents and references—together at last.")}</p>
    <label className="search-box"><span>⌕</span><input value={search} onChange={e => setSearch(e.target.value)} aria-label={t("Search the library")} placeholder={t("Search the collection")}/></label>
    <div className="file-list">{sampleFiles.filter(f => t(f.name).toLowerCase().includes(search.trim().toLowerCase())).map((f, i) => <div className="file-row" key={t(f.name)}><small>0{i + 1}</small><span className="file-icon">▤</span><span className="file-main"><strong>{t(f.name)}</strong><span>{t(f.desc)}</span></span><small className="file-type">{t(f.type)}</small><span>↗</span></div>)}</div>
  </>

}
