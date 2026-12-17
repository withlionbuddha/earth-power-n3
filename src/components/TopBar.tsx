import type { PageId } from '../types/navigation'
export default function TopBar({ navigate, goScreen, openCallMemo }: { navigate: (id: PageId) => void; goScreen: (n: number) => void; openCallMemo: () => void }) {
  return <section className="top-zone"><header className="topbar"><a className="brand" href="#home" onClick={e => { e.preventDefault(); navigate('home'); goScreen(0) }}><span className="brand-circle">e<span>.</span></span><strong>earth power <i>/ n3</i></strong></a><span className="topbar-center">A DIGITAL THINKING SPACE &nbsp; ✳</span><span className="topbar-end"><span className="status-dot"/> EXPLORATION MODE</span><button className="call-memo-open" type="button" onClick={openCallMemo}>통화 메모</button></header></section>
}
