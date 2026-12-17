export type CallMemo = {
  id: string
  title: string
  action: string
  due: string
  done: boolean
}
export type MemoFilter = 'all' | 'open' | 'done'
export const STORAGE_KEY = 'earth-power-n3.call-memos.v1'

export function decodeMemos(raw: string | null): CallMemo[] {
  if (!raw) return []
  const data: unknown = JSON.parse(raw)
  if (!Array.isArray(data)) throw new Error('Invalid memo data')
  return data.filter((row): row is CallMemo => {
    if (!row || typeof row !== 'object') return false
    const entry = row as Record<string, unknown>
    return typeof entry.id === 'string' && typeof entry.title === 'string' &&
      typeof entry.action === 'string' && typeof entry.due === 'string' && typeof entry.done === 'boolean'
  })
}

export function filterMemos(entries: CallMemo[], filter: MemoFilter) {
  return entries.filter(entry => filter === 'all' || entry.done === (filter === 'done'))
}

export function toggleMemo(entries: CallMemo[], id: string) {
  return entries.map(entry => entry.id === id ? { ...entry, done: !entry.done } : entry)
}
