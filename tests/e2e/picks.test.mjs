// The home page's framework picks (apps/site/picks.ts): one pick a visitor, moved when they
// change their mind. The Durable Object runs on Node's SQLite here.
import { DatabaseSync } from 'node:sqlite'
import { expect, test } from 'vitest'
import { PickCounter, SEED, picks } from '../../apps/site/picks.ts'

const make = () => {
  const db = new DatabaseSync(':memory:')
  const exec = (q, ...a) => { const s = db.prepare(q); const rows = /^select/i.test(q) ? s.all(...a) : (s.run(...a), []); return { toArray: () => rows } }
  return new PickCounter({ storage: { sql: { exec }, transactionSync: (fn) => fn() } })
}
const id = (n) => `00000000-0000-4000-8000-${String(n).padStart(12, '0')}`

test('a visitor counts once, and changing moves the pick', () => {
  const c = make()
  expect(c.counts()).toEqual(SEED)
  c.pick(id(1), 'solid', null, 'a')
  c.pick(id(1), 'solid', null, 'a')
  expect(c.counts()).toEqual({ ...SEED, solid: SEED.solid + 1 })
  c.pick(id(1), 'vue', null, 'a')
  expect(c.counts()).toEqual({ ...SEED, vue: SEED.vue + 1 })
})

test('someone the starting numbers already count moves, not adds', () => {
  const c = make()
  c.pick(id(1), 'react', 'vue', 'a')
  expect(c.counts()).toEqual({ ...SEED, react: SEED.react + 1, vue: SEED.vue - 1 })
  c.pick(id(2), 'vue', 'vue', 'a')
  expect(c.counts().vue).toBe(SEED.vue - 1)
})

test('one address adds at most 20 new visitors an hour', () => {
  const c = make()
  for (let i = 0; i < 50; i++) c.pick(id(i), 'web', null, 'a')
  expect(c.counts().web).toBe(SEED.web + 20)
  c.pick(id(99), 'web', null, 'b')
  expect(c.counts().web).toBe(SEED.web + 21)
})

test('the route takes only well-formed picks from the site', async () => {
  const c = make()
  const env = { PICKS: { idFromName: (n) => n, get: () => c } }
  const post = (body, origin = 'https://uispace.dev') => picks(new Request('https://uispace.dev/api/picks', { method: 'POST', headers: { origin }, body: JSON.stringify(body) }), env)
  expect((await post({ id: id(1), fw: 'vue' }, 'https://elsewhere.dev')).status).toBe(403)
  expect((await post({ id: 'me', fw: 'vue' })).status).toBe(400)
  expect((await post({ id: id(1), fw: 'ember' })).status).toBe(400)
  expect((await post(null)).status).toBe(400)
  expect(await (await post({ id: id(1), fw: 'vue' })).json()).toEqual({ ...SEED, vue: SEED.vue + 1 })
  const get = await picks(new Request('https://uispace.dev/api/picks'), env)
  expect(get.headers.get('cache-control')).toBe('no-store')
  expect((await get.json()).vue).toBe(SEED.vue + 1)
})
