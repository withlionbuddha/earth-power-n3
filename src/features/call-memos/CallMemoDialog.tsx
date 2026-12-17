import { useEffect, useRef, useState, type FormEvent, type RefObject } from 'react'
import { Button, Input } from '../../components/ui'
import { decodeMemos, filterMemos, STORAGE_KEY, toggleMemo, type CallMemo, type MemoFilter } from './model'
import './callMemo.css'

const emptyDraft = { title: '', action: '', due: '' }
const filters: { id: MemoFilter; label: string }[] = [
  { id: 'all', label: '전체' }, { id: 'open', label: '진행 중' }, { id: 'done', label: '완료' },
]

function readMemos() {
  try { return { items: decodeMemos(localStorage.getItem(STORAGE_KEY)), available: true } }
  catch { return { items: [], available: false } }
}

export default function CallMemoDialog({ dialogRef }: { dialogRef: RefObject<HTMLDialogElement | null> }) {
  const [saved, setSaved] = useState(readMemos)
  const [draft, setDraft] = useState(emptyDraft)
  const [filter, setFilter] = useState<MemoFilter>('all')
  const [message, setMessage] = useState('')
  const [audio, setAudio] = useState('')
  const urlRef = useRef('')
  const pickerRef = useRef<HTMLInputElement>(null)
  const titleRef = useRef<HTMLInputElement>(null)
  const items = saved.items
  const matches = filterMemos(items, filter)
  const pending = items.filter(item => !item.done).length

  useEffect(() => () => { if (urlRef.current) URL.revokeObjectURL(urlRef.current) }, [])

  function selectAudio(file: File | undefined) {
    if (urlRef.current) URL.revokeObjectURL(urlRef.current)
    urlRef.current = file ? URL.createObjectURL(file) : ''
    setAudio(urlRef.current)
  }

  function save(next: CallMemo[], success: string) {
    try {
      if (!saved.available) throw new Error('Storage unavailable')
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      setMessage(success)
    } catch {
      setMessage('브라우저 저장을 사용할 수 없어 이 탭을 닫기 전까지만 남습니다.')
    }
    setSaved({ ...saved, items: next })
  }

  function addMemo(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const title = draft.title.trim(), action = draft.action.trim()
    if (!title || !action) { setMessage('제목과 다음 할 일을 입력해 주세요.'); return }
    const id = crypto.randomUUID()
    save([{ id, title, action, due: draft.due, done: false }, ...items], '메모를 저장했어요.')
    setDraft(emptyDraft)
    if (filter === 'done') setFilter('all')
    titleRef.current?.focus()
  }

  function download() {
    const url = URL.createObjectURL(new Blob([JSON.stringify(items, null, 2)], { type: 'application/json' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'earth-power-call-memos.json'
    link.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  return <dialog className="call-memo-dialog" ref={dialogRef} aria-labelledby="call-memo-heading"
    onClose={() => { selectAudio(undefined); if (pickerRef.current) pickerRef.current.value = '' }}
    onWheel={event => event.stopPropagation()}>
    <header className="call-memo-heading">
      <div><p className="call-memo-kicker">CALL NOTES · LOCAL WORKSPACE</p><h2 id="call-memo-heading">통화 메모</h2></div>
      <Button variant="ghost" size="sm" onClick={() => dialogRef.current?.close()}>닫기</Button>
    </header>
    <p className="call-memo-intro">통화 뒤 해야 할 일을 기록하고, 끝낸 항목을 체크하세요.</p>
    <p className="call-memo-privacy">녹음과 메모는 서버로 전송하지 않습니다. 녹음 파일은 재생만 하고 저장하지 않으며, 메모는 이 브라우저에 남습니다. 민감한 정보는 입력하지 마세요.</p>
    <div className="call-memo-layout">
      <form className="call-memo-editor" onSubmit={addMemo}>
        <details>
          <summary>녹음 파일 듣기 (선택)</summary>
          <label htmlFor="call-memo-audio">이 기기의 오디오 파일</label>
          <input id="call-memo-audio" ref={pickerRef} type="file" accept="audio/*,.m4a,.aac,.amr,.wav,.mp3" onChange={event => selectAudio(event.target.files?.[0])}/>
          {audio && <audio key={audio} controls preload="metadata" aria-label="선택한 녹음 재생" src={audio}
            onError={() => setMessage('이 브라우저에서 파일을 재생할 수 없습니다. 호환되는 오디오 파일을 선택해 주세요.')}/>}
        </details>
        <Input label="메모 제목" ref={titleRef} required maxLength={90} value={draft.title}
          onChange={event => setDraft({ ...draft, title: event.target.value })} placeholder="예: 금요일 픽업 주문"/>
        <label className="call-memo-text-label" htmlFor="call-memo-action">다음 할 일</label>
        <textarea id="call-memo-action" required maxLength={1200} rows={3} value={draft.action}
          onChange={event => setDraft({ ...draft, action: event.target.value })} placeholder="예: 오후 2시까지 수량 확인하기"/>
        <Input label="기한 (선택)" type="date" value={draft.due} onChange={event => setDraft({ ...draft, due: event.target.value })}/>
        <Button type="submit">메모 저장</Button>
      </form>
      <section className="call-memo-list" aria-labelledby="call-memo-list-label">
        <div className="call-memo-list-head">
          <h3 id="call-memo-list-label">할 일 <small>{pending}개 남음</small></h3>
          <Button variant="outline" size="sm" disabled={!items.length} onClick={download}>JSON 내보내기</Button>
        </div>
        <div className="call-memo-filters" aria-label="상태 필터">{filters.map(item =>
          <Button key={item.id} size="sm" variant={filter === item.id ? 'secondary' : 'ghost'}
            aria-pressed={filter === item.id} onClick={() => setFilter(item.id)}>{item.label}</Button>)}</div>
        {matches.length === 0 ? <p className="call-memo-empty">표시할 메모가 없어요.</p> : <ul>{matches.map(item =>
          <li key={item.id}>
            <label><input type="checkbox" checked={item.done} onChange={() => save(toggleMemo(items, item.id), item.done ? '진행 중으로 변경했어요.' : '완료로 표시했어요.')}/><strong>{item.title}</strong></label>
            <p>{item.action}</p>
            <div className="call-memo-meta">
              <span>{item.due ? '기한 ' + item.due : '기한 미정'}</span>
              <Button size="sm" variant="ghost" aria-label={item.title + ' 삭제'} onClick={() => {
                if (window.confirm('이 메모를 삭제할까요?')) save(items.filter(memo => memo.id !== item.id), '메모를 삭제했어요.')
              }}>삭제</Button>
            </div>
          </li>)}</ul>}
      </section>
    </div>
    <p className="call-memo-status" role="status">{message || (!saved.available ? '브라우저 저장에 접근할 수 없습니다.' : '')}</p>
  </dialog>
}
