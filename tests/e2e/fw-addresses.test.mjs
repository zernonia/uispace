// Each component's address in each framework (/vue/kanban/): the names both the browser and the
// Worker go by, and what the built heads say. No browser needed.
import { existsSync, readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { pathIn, plainPath } from '../../apps/site/src/catalog.ts'
import { fwPage } from '../../apps/site/fw-pages.ts'

test('a component has one address without a framework and one in each', () => {
  expect(pathIn('/c/kanban/', 'vue')).toBe('/vue/kanban/')
  expect(pathIn('/vue/kanban/', 'web')).toBe('/web-components/kanban/')
  expect(pathIn('/web-components/kanban/', 'react')).toBe('/react/kanban/')
  expect(plainPath('/web-components/kanban/')).toBe('/c/kanban/')
  // A framework's own page moves to another's; anything else stays.
  expect(pathIn('/vue/', 'angular')).toBe('/angular/')
  for (const path of ['/', '/styling/', '/browse/chart/', '/c/kanban/index.md', '/preview/kanban/', '/utilities/spring/']) expect(pathIn(path, 'vue')).toBe(path)
})

test('the Worker takes only those addresses', () => {
  expect(fwPage('/vue/kanban/')).toMatchObject({ fw: 'vue', slug: 'kanban', slash: true })
  expect(fwPage('/web-components/kanban')).toMatchObject({ fw: 'web', slug: 'kanban', slash: false })
  for (const path of ['/vue/', '/vue', '/c/kanban/', '/vue/kanban/x', '/vue/kanban/index.md', '/r/vue/kanban.json']) expect(fwPage(path)).toBeNull()
})

test.skipIf(!existsSync('apps/site/dist/_fw/kanban.json'))('the built heads name their own page', () => {
  const heads = JSON.parse(readFileSync('apps/site/dist/_fw/kanban.json', 'utf8'))
  expect(Object.keys(heads)).toEqual(['react', 'vue', 'svelte', 'solid', 'angular', 'web'])
  expect(heads.vue).toContain('<title>Vue Kanban')
  expect(heads.vue).toContain('<link rel="canonical" href="https://uispace.dev/vue/kanban/">')
  expect(new Set(Object.values(heads).map((h) => /<title>(.*?)<\/title>/.exec(h)[1])).size).toBe(6)
})

test('what is not there is said for now, never for a year', async () => {
  const { default: worker } = await import('../../apps/site/worker.ts')
  const kept = { 'cache-control': 'public, max-age=31536000, immutable' }
  const ASSETS = { fetch: async (r) => { const p = new URL(r.url).pathname; return p === '/404' ? new Response('<h1>Page not found</h1>') : p === '/assets/a.js' ? new Response('ok', { headers: kept }) : new Response(null, { status: 404, headers: kept }) } }
  const get = (path) => worker.fetch(new Request(`https://uispace.dev${path}`), { ASSETS })
  const gone = await get('/assets/b.js')
  expect([gone.status, gone.headers.get('cache-control'), await gone.text()]).toEqual([404, 'no-store', 'Not found'])
  for (const path of ['/nope/', '/vue/nope/']) {
    const page = await get(path)
    expect([page.status, page.headers.get('cache-control')]).toEqual([404, 'no-store'])
    expect(await page.text()).toContain('Page not found')
  }
  expect((await get('/assets/a.js')).headers.get('cache-control')).toContain('immutable')
})
