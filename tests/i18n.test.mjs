import assert from 'node:assert/strict'
import test from 'node:test'
import { detectLocale, locales, number, translate, weekday } from '../src/i18n/locales.ts'
test('uses the first supported browser language and handles region variants', () => {
 assert.equal(detectLocale(['fr-CA','ko-KR']), 'ko')
 assert.equal(detectLocale(['zh-Hant-TW','en-US']), 'zh-CN')
 assert.equal(detectLocale(['ar-EG']), 'en')
 assert.equal(locales.length, 3)
})
test('translates supported locales and falls back to English', () => {
 assert.equal(translate('ko','Library'), '라이브러리')
 assert.equal(translate('zh-CN','Library'), '资料库')
 assert.equal(translate('en','Library'), 'Library')
 assert.equal(translate('ko','Unknown phrase'), 'Unknown phrase')
 assert.equal(translate('zh-CN','constructor'), 'constructor')
})
test('formats weekday and metric locally', () => {
 assert.equal(weekday('ko',0),'월')
 assert.equal(weekday('en',0),'Mon')
 assert.equal(number('ko',8),'08')
})
