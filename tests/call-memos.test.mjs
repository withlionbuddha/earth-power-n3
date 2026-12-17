import assert from 'node:assert/strict'
import test from 'node:test'
import { decodeMemos, filterMemos, toggleMemo } from '../src/features/call-memos/model.ts'

const rows = [
  { id: 'one', title: '주문', action: '확인하기', due: '', done: false },
  { id: 'two', title: '회의', action: '회신하기', due: '2026-12-19', done: true },
]
test('memo storage: valid rows round trip and invalid rows are excluded', () => {
  assert.deepEqual(decodeMemos(null), [])
  assert.deepEqual(decodeMemos(JSON.stringify([...rows, null, { id: 'broken' }])), rows)
  assert.throws(() => decodeMemos('{}'))
})
test('status toggles immutably and filters remain consistent', () => {
  const next = toggleMemo(rows, 'one')
  assert.equal(rows[0].done, false)
  assert.equal(next[0].done, true)
  assert.equal(filterMemos(next, 'open').length, 0)
  assert.equal(filterMemos(next, 'done').length, 2)
  assert.deepEqual(filterMemos(rows, 'all'), rows)
})
