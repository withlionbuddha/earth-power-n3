import { useLocale } from '../i18n/context'
import { useState } from 'react'
import { previewStudioReply } from '../services/studioService'
export default function StudioPage() {
  const { t } = useLocale()
  const [message, setMessage] = useState('')
  const [chat, setChat] = useState<{ role: 'me' | 'ai'; text: string }[]>([])
return <>
    <div className="page-overline"><span>{t("AN OPEN CANVAS")}</span><span className="quiet-status">{t("DEMO MODE")}</span></div>
    <h2 className="section-title">{t("Start with")}<br/><em>{t("a question.")}</em></h2><p className="section-subtitle">{t("A simple conversation space for your next experiment.")}</p>
    <div className="chat">
      <div className="chat-head"><span className="chat-avatar">✳</span><strong>{t("Studio Assistant")}</strong><span className="quiet-status">● {t("Preview")}</span></div>
      <div className="chat-body" aria-live="polite">{[{role:"ai",text:"Welcome to the studio. What would you like to explore?"}, ...chat].map((item, i) => <p key={i} className={'bubble ' + item.role}>{item.role === 'ai' ? t(item.text) : item.text}</p>)}</div>
      <form className="chat-input" onSubmit={e => { e.preventDefault(); if (!message.trim()) return; setChat(c => [...c, { role: 'me', text: message.trim() }, { role: 'ai', text: previewStudioReply() }]); setMessage('') }}>
        <input aria-label={t("Your message")} placeholder={t("Ask something interesting...")} value={message} onChange={e => setMessage(e.target.value)}/><button type="submit" aria-label={t("Send message")}>↗</button>
      </form>
    </div>
  </>

}
