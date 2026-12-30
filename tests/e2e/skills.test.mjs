// The CSS and Port skills: their scripts say what is true, and the pages show what they said.
import { test, beforeAll, afterAll } from 'vitest'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { css, port, run, serve } from '../../scripts/skills.mjs'

import.meta.glob(['../../skills/uispace-{css,port}/**/*.mjs', '../../scripts/skills.mjs', '../../apps/site/public/css-skill/*', '../../apps/playground/src/port/**/*'], { query: '?raw' })

const root = join(import.meta.dirname, '../..')
const data = JSON.parse(readFileSync(join(root, 'apps/site/data/skills.json'), 'utf8'))
let site
beforeAll(async () => { site = await serve(join(root, 'apps/site/public/css-skill')) })
afterAll(() => site.close())
const why = (...args) => run('uispace-css/scripts/why.mjs', args)

test('css: the page shows what the scripts say today', async () => {
  const now = await css()
  assert.deepEqual(now.why, data.css.why, 'run node scripts/skills.mjs css')
  // Not the whole text: how many boxes change size depends on the machine's fonts.
  const changed = (text) => /Styles changed on \d+ elements/.exec(text)?.[0]
  assert.equal(changed(now.after), changed(data.css.after))
  assert.match(now.still, /No style changed/)
})

test('css: a shorthand, a side and a logical name meet, however it is asked', async () => {
  for (const asked of [[], ['padding'], ['padding-inline'], ['padding-left']]) {
    const { out } = await why(`${site.at}/broken.html`, '#buy', ...asked)
    assert.match(out, /padding-left(, padding-right)?: 0px\n\s+wins\s+padding: 0/, `asked ${asked}`)
    assert.match(out, /loses\s+padding-inline: .*\.px-6.*layer utilities/)
    assert.doesNotMatch(out, /undefined/)
  }
})

test('css: what matches nothing says so', async () => {
  const none = await why(`${site.at}/broken.html`, '.nothing')
  assert.equal(none.code, 1)
  assert.match(none.err, /Nothing on the page matches/)
  assert.match((await why(`${site.at}/nope.html`, 'a')).err, /answered 404/)
})

test('port: all six pass, and the first tries fail where the page says', async () => {
  const { text, ...now } = await port()
  assert.deepEqual(now, data.port, `run node scripts/skills.mjs port\n${text}`)
  for (const fw of ['react', 'vue', 'svelte', 'solid', 'angular', 'web']) assert.deepEqual(now.passed[fw], { passed: now.checks.length, same: true }, fw)
  assert.deepEqual(now.failed['angular-first'], ['A prop left out has its default, and so has one that is undefined'])
})

test('port: a page that never gets ready is a failure, not a wait', async () => {
  const r = await run('uispace-port/scripts/run.mjs', [join(root, 'skills/uispace-port/references/checks-example.mjs'), `react=${site.at}/broken.html`])
  assert.equal(r.code, 1)
  assert.match(r.out, /never offered window\.lab/)
})
