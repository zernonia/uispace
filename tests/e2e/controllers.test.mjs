// Controllers on their own, in Node: what they say about work they can't do themselves (sending a file,
// making a key, saving a password, copying), and sums that need no page. Fast, so a release runs them.
import { test, beforeAll, afterAll } from 'vitest'
import assert from 'node:assert/strict'
import { createApiKey } from '../../packages/core/dist/components/api-key.js'
import { createCodeBlock } from '../../packages/core/dist/components/code-block.js'
import { createColorPalette } from '../../packages/core/dist/components/color-palette.js'
import { createCommitList } from '../../packages/core/dist/components/commit-list.js'
import { createDataGrid } from '../../packages/core/dist/components/data-grid.js'
import { createDataList } from '../../packages/core/dist/components/data-list.js'
import { createFileUpload } from '../../packages/core/dist/components/file-upload.js'
import { createPasswordStrength } from '../../packages/core/dist/components/password-strength.js'
import { createScheduleEditor, readSchedule } from '../../packages/core/dist/components/schedule-editor.js'
import { createStreamingMessage } from '../../packages/core/dist/components/streaming-message.js'
import { createFileManager } from '../../packages/core/dist/blocks/file-manager.js'
import { createHeroTerminal } from '../../packages/core/dist/blocks/hero-terminal.js'
import { createSettingsDeveloper } from '../../packages/core/dist/blocks/settings-developer.js'
import { createSettingsSecurity } from '../../packages/core/dist/blocks/settings-security.js'
import { createSignContract } from '../../packages/core/dist/blocks/sign-contract.js'
import { callTool, handle } from '../../apps/site/worker.ts'
import { buildCatalog } from '../../apps/site/catalog.mjs'

import.meta.glob([
  '../../packages/core/src/copy.ts',
  '../../packages/core/src/components/{accepts,api-key,code-block,color-palette,commit-list,data-grid,data-list,file-upload,password-strength,schedule-editor,streaming-message}.ts',
  '../../packages/core/src/blocks/{file-manager,hero-terminal,settings-developer,settings-security,sign-contract}.ts',
  '../../apps/site/{worker.ts,catalog.mjs}',
])

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const file = (name, size = 1000, type = '') => ({ name, size, type })
let clipboard
beforeAll(() => {
  // What the controllers call for timers; anime.js has been loaded without it, as on a server.
  globalThis.window = globalThis
  globalThis.cancelAnimationFrame ??= () => {}
  Object.defineProperty(globalThis, 'navigator', { configurable: true, value: { clipboard: { writeText: (t) => clipboard(t) } } })
})
afterAll(() => { delete globalThis.window })

test('a file upload sends nothing by itself, and hands each file over', async () => {
  const added = [], sent = []
  const up = createFileUpload({ accept: 'image/*,.pdf', maxMb: 1, onAdd: (e) => added.push(e.file.name), onUpload: (e) => sent.push(e) })
  up.add([file('a.png', 1000, 'image/png'), file('notes.txt', 1000, 'text/plain'), file('big.pdf', 2e6), file('photo.JPG')])
  await sleep(300)
  assert.deepEqual(up.getState().files.map((f) => [f.name, f.status, f.note]), [
    ['a.png', 'ready', 'Added'], ['notes.txt', 'error', 'Not a kind of file that goes here'], ['big.pdf', 'error', 'Too large'], ['photo.JPG', 'ready', 'Added'],
  ])
  assert.deepEqual(added, ['a.png', 'photo.JPG'])
  assert.deepEqual(sent, [], 'nothing says it was uploaded')
})

test('a file upload sends with `send`: progress, result, failure and stopping', async () => {
  const jobs = {}, sent = []
  const send = (f, info) => new Promise((ok, no) => { jobs[f.name] = { ok, no, ...info } })
  const up = createFileUpload({ send, onUpload: (e) => sent.push(e) })
  const of = (name) => up.getState().files.find((f) => f.name === name)
  up.add([file('a.png'), file('b.png'), file('c.png')])
  jobs['a.png'].progress(0.4)
  assert.equal(of('a.png').note, '40%')
  jobs['a.png'].ok({ id: 7 })
  jobs['b.png'].no(new Error('The server answered 500'))
  await sleep(5)
  assert.equal(of('a.png').status, 'done')
  assert.deepEqual([sent.length, sent[0].name, sent[0].file.name, sent[0].result], [1, 'a.png', 'a.png', { id: 7 }])
  assert.deepEqual([of('b.png').status, of('b.png').note], ['error', 'The server answered 500'])
  up.remove(of('c.png').id)
  assert.equal(jobs['c.png'].signal.aborted, true, 'taking a file off the list stops it')
  jobs['c.png'].ok()
  await sleep(5)
  assert.equal(sent.length, 1)
})

test('a file manager lists what was added, and what was sent', async () => {
  const names = (m) => (m.getState().files.find((f) => f.id === 'uploads')?.children ?? []).map((f) => f.name)
  const plain = createFileManager({ files: [] })
  plain.added(file('a.txt'))
  assert.deepEqual(names(plain), ['a.txt'])
  const sending = createFileManager({ files: [], send: async () => {} })
  sending.added(file('a.txt'))
  assert.deepEqual(names(sending), [], 'not before it has gone up')
  sending.upload({ name: 'a.txt', file: file('a.txt'), result: 1 })
  assert.deepEqual(names(sending), ['a.txt'])
})

test('an API key never makes a key: it asks, and shows the one it is given', async () => {
  const asked = []
  const key = createApiKey({ value: 'sk_live_old_aaaaaaaaaaaaaaaa', onRotate: (e) => asked.push(e) })
  key.reveal()
  key.rotate()
  key.rotate()
  assert.deepEqual(asked, [{ previous: 'sk_live_old_aaaaaaaaaaaaaaaa' }], 'once, however often it is pressed')
  assert.equal(key.getState().rolling, true)
  key.setValue('sk_live_new_bbbbbbbbbbbbbbbb')
  await sleep(1100)
  assert.deepEqual([key.getState().display, key.getState().rolling], ['sk_live_new_bbbbbbbbbbbbbbbb', false])
  // Outside a roll a new value simply shows.
  key.setValue('sk_live_third_cccccccccccccc')
  assert.equal(key.getState().display, 'sk_live_third_cccccccccccccc')

  const dev = createSettingsDeveloper({ apiKey: 'uv_live_1', usage: [], onRotate: (e) => asked.push(e) })
  dev.rotate('uv_live_1')
  assert.deepEqual(asked.at(-1), { previous: 'uv_live_1' })
  dev.setApiKey('uv_live_2')
  assert.match(dev.getState().code, /Bearer uv_live_2"/)
})

test('security settings hand over the password, and draw only the secret they are given', () => {
  const saved = []
  const s = createSettingsSecurity({ groups: [], onSave: (e) => saved.push(e) })
  assert.equal(s.getState().otp, '', 'no secret, no code')
  s.setSecret('ABCD EFGH')
  s.setIssuer('Tally & Co')
  s.setAccount('ada@example.com')
  const at = new URL(s.getState().otp)
  assert.equal(decodeURIComponent(at.pathname.replace(/^\/+totp\/|^\//, '')), 'Tally & Co:ada@example.com')
  assert.deepEqual([at.searchParams.get('secret'), at.searchParams.get('issuer')], ['ABCDEFGH', 'Tally & Co'])
  s.save()
  assert.equal(saved.length, 0)
  s.score(4, true, 'Maple-tea-33')
  s.save()
  assert.deepEqual(saved, [{ password: 'Maple-tea-33', score: 4 }])

  const signed = []
  const c = createSignContract({ title: 'T', signer: 'Ada', onSign: (e) => signed.push(e) })
  c.drawn(false, 'data:image/png;base64,AAAA')
  c.sign()
  assert.deepEqual(signed, [{ name: 'Ada', signature: 'data:image/png;base64,AAAA' }])
})

test('password strength: the event agrees with the meter, whatever the minimum', () => {
  for (const [minLength, value] of [[8, 'Abcdef1!'], [16, 'Abcdefghij1!'], [undefined, 'Abcdefghij1!'], [12, '']]) {
    let said
    const p = createPasswordStrength({ minLength, onScore: (e) => { said = e } })
    p.type(value)
    assert.deepEqual(said, { score: p.getState().score, strong: p.getState().score === 4, value }, `${minLength}: ${value}`)
  }
})

test('a copy that failed is not called copied', async () => {
  const heard = []
  const on = (e) => heard.push(e)
  const made = {
    'color palette': [createColorPalette({ colors: [{ name: 'Sky', value: '#0af' }], onCopy: on }), ['#0af'], (s) => s.swatches[0].copied],
    'commit list': [createCommitList({ commits: [{ id: '1', sha: 'abc1234', message: 'm', author: 'A', time: '', day: 'd' }], onCopy: on }), ['abc1234'], (s) => s.days[0].commits[0].copied],
    'data list': [createDataList({ items: [{ id: '1', label: 'l', value: 'v', copyable: true }] }), ['1'], (s) => s.rows[0].copied],
    'API key': [createApiKey({ value: 'sk_live_x', onCopy: on }), [], (s) => s.copied],
    'code block': [createCodeBlock({ code: 'x', onCopy: on }), [], (s) => s.copied],
    'hero terminal': [createHeroTerminal({ title: 't', command: 'c', onCopy: on }), [], (s) => s.copied],
    'streaming message': [createStreamingMessage({ answers: ['x'] }), [], (s) => s.copied],
  }
  for (const [name, [c, args, copied]] of Object.entries(made)) {
    clipboard = () => Promise.reject(new Error('denied'))
    await c.copy(...args)
    assert.equal(copied(c.getState()), false, `${name}: refused`)
    assert.equal(heard.length, 0, `${name}: no event`)
    clipboard = () => Promise.resolve()
    await c.copy(...args)
    assert.equal(copied(c.getState()), true, `${name}: copied`)
    heard.length = 0
    c.destroy()
  }
})

test('a data grid undoes its own edits and keeps the rows that came since', () => {
  const columns = [{ id: 'id', label: 'ID' }, { id: 'n', label: 'N' }]
  let rows
  const grid = (list, more) => createDataGrid({ columns, rows: list, onRowsChange: (e) => { rows = e.rows }, ...more })
  const cells = (g) => g.getState().rows.map((r) => r.cells[1].text).join()
  const g = grid([{ id: 'a', n: '1' }, { id: 'b', n: '2' }])
  g.setCell('a', 'n', '9')
  g.setRows([{ id: 'new', n: '0' }, { id: 'a', n: '9' }, { id: 'b', n: '5' }])
  g.undo()
  assert.deepEqual(rows, [{ id: 'new', n: '0' }, { id: 'a', n: '1' }, { id: 'b', n: '5' }])
  g.redo()
  assert.deepEqual(rows, [{ id: 'new', n: '0' }, { id: 'a', n: '9' }, { id: 'b', n: '5' }])
  // The row has gone: nothing to put back, and nothing breaks.
  g.setRows([{ id: 'b', n: '5' }])
  rows = null
  g.undo()
  assert.equal(rows, null)

  // An edit to the key itself goes back too.
  const k = grid([{ id: 'a', n: '1' }])
  k.setCell('a', 'n', '2')
  k.setCell('a', 'id', 'z')
  k.undo()
  k.undo()
  assert.deepEqual(rows, [{ id: 'a', n: '1' }])
  k.redo()
  k.redo()
  assert.deepEqual(rows, [{ id: 'z', n: '2' }])

  // Rows with no key are only known by their place, which new rows change.
  const loose = grid([{ n: '1' }, { n: '2' }])
  loose.setCell('0', 'n', '9')
  loose.setRows([{ n: '7' }, { n: '9' }, { n: '2' }])
  assert.equal(loose.getState().canUndo, false)

  // Sorted: other rows are sorted afresh; the same rows handed back stay where they are.
  const s = grid([{ id: 'a', n: '3' }, { id: 'b', n: '1' }, { id: 'c', n: '2' }])
  s.sortBy('n')
  assert.equal(cells(s), '1,2,3')
  s.setCell('b', 'n', '8')
  s.setRows(rows.map((r) => ({ ...r })))
  assert.equal(cells(s), '8,2,3', 'an edited row doesn’t jump away')
  s.setRows([{ id: 'x', n: '2' }, { id: 'y', n: '3' }, { id: 'z', n: '1' }])
  assert.equal(cells(s), '1,2,3')
})

test('a schedule shows no rule cron wouldn’t take', () => {
  assert.equal(readSchedule('0 9 * * 5-1'), null)
  assert.deepEqual(readSchedule('0 9 * * 5-7').days, [0, 5, 6])
  assert.match(createScheduleEditor({ value: '0 9 * * 5-1' }).getState().text, /^Every weekday/)
})

test('the MCP server can search every kind in the catalogue', async () => {
  const catalog = await buildCatalog()
  const env = { ASSETS: { fetch: async () => Response.json({ items: catalog }) } }
  const { result } = await handle(env, 'https://uispace.dev', { jsonrpc: '2.0', id: 1, method: 'tools/list' })
  const kinds = result.tools.find((t) => t.name === 'search_components').inputSchema.properties.kind.enum
  for (const kind of new Set(catalog.map((c) => c.kind))) assert.ok(kinds.includes(kind), kind)
  assert.match((await callTool(env, 'https://uispace.dev', 'search_components', { kind: 'map', query: 'choropleth' })).content[0].text, /choropleth-map/)
})
