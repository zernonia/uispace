// Tool call, agent run, streaming message, inline citation and voice input, in all six frameworks.
import { test, beforeAll, afterAll } from 'vitest'
import assert from 'node:assert/strict'
import { startBrowser, wait } from './helpers.mjs'
import { ctx, FRAMEWORKS } from './shared.mjs'
import { kit, S } from './next-kit.mjs'

import.meta.glob([
  '../../packages/core/src/components/{tool-call,agent-run,streaming-message,inline-citation,voice-input}.ts',
  '../../registry/{tool-call,agent-run,streaming-message,inline-citation,voice-input}/*.spec.mjs',
  '../../packages/theme/src/ai-2.css',
  '../../apps/playground/src/animated/items-next.ts',
])

let b
beforeAll(async () => { b = ctx.b = await startBrowser(); await b.page.setViewport({ width: 1200, height: 900 }) })
afterAll(() => b.close())

for (const fw of FRAMEWORKS) {
  test(`${fw}: the 0.4 AI components`, async () => {
    const { p, visit, hover, tap, tapText, count, text, texts, attr, log, clean } = kit(b, fw)
    const opaque = (sel) => p.$eval(sel, (e) => !/rgba\(.*, 0\)|transparent/.test(getComputedStyle(e).backgroundColor))

    await visit('tool-call')
    const head = S('tool-call-head')
    assert.equal(await attr(head, 'aria-expanded'), 'true', 'it opens while it waits')
    await tap(S('tool-call-allow'), 0, 600)
    assert.equal(await log(), 'Allowed once')
    assert.equal(await attr(head, 'aria-expanded'), 'false', 'it folds once it runs')
    assert.ok(await p.$eval(S('tool-call-panel'), (e) => e.inert && e.getBoundingClientRect().height < 2))
    await tapText('#tool-call button', 'Finish the run')
    await tap(head, 0, 500)
    assert.match(await text(S('tool-call-output')), /^Sent to/)
    await tapText('#tool-call button', 'Ask again', 500)
    await tap(S('tool-call-deny'))
    assert.equal(await text(S('tool-call-word')), 'Denied')
    clean('tool call')

    await visit('agent-run')
    assert.equal(await text(S('agent-run-count')), '2 of 5')
    assert.equal(await count(`${S('agent-run-step')}:not([data-shut])`), 6)
    await tapText('#agent-run button', 'Next step', 500)
    assert.equal(await count(`${S('agent-run-step')}[data-shut]`), 2, 'a finished sub-agent folds its steps away')
    await tap(S('agent-run-fold'), 0, 500)
    assert.equal(await count(`${S('agent-run-step')}[data-shut]`), 0)
    await tap(`${S('agent-run-queue')} li button`)
    assert.equal(await count(S('agent-run-queue')), 0)
    clean('agent run')

    await visit('streaming-message', 500)
    const words = () => count(`${S('streaming-message-word')}[data-in]`)
    const early = await words()
    assert.equal(await attr(S('streaming-message'), 'aria-busy'), 'true')
    await wait(700)
    assert.ok((await words()) > early, 'words keep arriving')
    await p.waitForSelector(`${S('streaming-message')}[aria-busy="false"]`, { timeout: 15000 })
    assert.deepEqual([await count(`${S('streaming-message-text')} li`), await count(`${S('streaming-message-text')} pre`), await text(`${S('streaming-message-text')} strong`)], [2, 1, 'quick and barely bounces'])
    await tap('[data-icon="retry"]', 0, 200)
    assert.equal(await text(`${S('streaming-message-turn')} span`), '2 / 2')
    await p.waitForSelector(`${S('streaming-message')}[aria-busy="false"]`, { timeout: 15000 })
    await tap('[data-icon="back"]', 0, 150)
    assert.equal(await attr(S('streaming-message'), 'aria-busy'), 'false', 'an answer already read comes back at once')
    await tap('[data-icon="up"]')
    assert.equal(await log(), 'Rated up')
    assert.equal(await attr('[data-icon="up"]', 'aria-pressed'), 'true')
    clean('streaming message')

    await visit('inline-citation')
    assert.deepEqual(await texts(S('inline-citation-mark')), ['1', '2', '3'])
    await hover(S('inline-citation-mark'))
    await wait(500)
    assert.equal(await text(S('inline-citation-title')), 'How a purr is made')
    assert.ok(await opaque(S('inline-citation-card')), 'the card has a background')
    await hover(S('inline-citation-mark'), 1)
    await wait(600)
    assert.match(await text(S('inline-citation-title')), /^Purring in clinics/)
    await p.mouse.move(2, 2)
    await wait(500)
    assert.equal(await count(S('inline-citation-card')), 0)
    await p.keyboard.press('Tab')
    await p.focus(S('inline-citation-mark'))
    await wait(300)
    assert.equal(await count(S('inline-citation-card')), 1, 'focus shows it')
    await p.keyboard.press('Escape')
    await wait(150)
    assert.equal(await count(S('inline-citation-card')), 0)
    clean('inline citation')

    await visit('voice-input')
    await tap(S('voice-input-button'), 0, 2600)
    assert.equal(await attr(S('voice-input-button'), 'aria-label'), 'Stop and use this')
    assert.match(await text(S('voice-input-words')), /^Remind me/)
    const lit = await p.$eval('#voice-input canvas', (c) => { const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 60) n++; return n / (d.length / 4) })
    assert.ok(lit > 0.04, `the voice is drawn (${lit})`)
    await tap(S('voice-input-button'))
    assert.match(await log(), /^2\.\d+s: Remind me/)
    await tap(S('voice-input-button'), 0, 800)
    await p.keyboard.press('Escape')
    await wait(200)
    assert.equal(await text(S('voice-input-words')), 'Press the microphone and talk')
    clean('voice input')
  }, 120000)
}
