// Runs the CSS and Port skills' own scripts on the screens their pages show, and keeps what they
// say in apps/site/data/skills.json: node scripts/skills.mjs [css|port], after a change to a script in
// skills/uispace-css or skills/uispace-port, to apps/site/public/css-skill, or to
// apps/playground/src/port (build the playground first: pnpm build:playground).
import { execFile } from 'node:child_process'
import { existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join } from 'node:path'

const root = join(import.meta.dirname, '..'), file = join(root, 'apps/site/data/skills.json')
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript' }
/** Serves a folder. `swap` answers one address with another file, to stand for a change to the code. */
export async function serve(dir, swap = {}) {
  const server = createServer((q, r) => { const p = new URL(q.url, 'http://x').pathname; try { const d = readFileSync(join(dir, swap[p] ?? p)); r.setHeader('content-type', TYPES[extname(p)] ?? 'application/octet-stream'); r.end(d) } catch { r.statusCode = 404; r.end() } })
  await new Promise((ok) => server.listen(0, ok))
  return { at: `http://localhost:${server.address().port}`, swap, close: () => server.close() }
}
export const run = (script, args, cwd = root) => new Promise((ok) => execFile('node', [join(root, 'skills', script), ...args], { cwd, maxBuffer: 2e7 }, (e, out, err) => ok({ code: e?.code ?? 0, out, err })))

/** The parts of the card, and what beat what on each. */
export const PARTS = ['main', 'h1', 'main > p', '#buy', '#save', 'a']
export async function css() {
  const s = await serve(join(root, 'apps/site/public/css-skill')), why = {}
  for (const page of ['broken', 'important', 'fixed']) {
    why[page] = {}
    for (const part of PARTS) {
      const { props } = JSON.parse((await run('uispace-css/scripts/why.mjs', [`${s.at}/${page}.html`, part, '--json'])).out)
      const rows = new Map(), one = (d) => ({ rule: `${d.name}: ${d.value}`, by: d.selector?.replaceAll('\\', ''), file: d.file.replace(/^\//, ''), layer: d.layer })
      for (const { winner, losers } of Object.values(props)) {
        // What was asked for on the element itself, by a class: won, or lost.
        const asked = winner?.selector?.startsWith('.') ? winner : losers.find((l) => l.selector?.startsWith('.'))
        if (asked) rows.set(`${asked.name}|${asked.selector}`, { asked: one(asked), ...(asked === winner ? { won: true } : { by: one(winner), because: asked.because }) })
      }
      why[page][part] = [...rows.values()]
    }
  }
  s.swap['/shop.html'] = 'broken.html'
  // same.mjs keeps its copies in the folder it is run from; its browser comes from this repository.
  await run('uispace-css/scripts/same.mjs', ['save', 'skills-page', `${s.at}/shop.html`])
  const still = await run('uispace-css/scripts/same.mjs', ['check', 'skills-page'])
  s.swap['/shop.html'] = 'fixed.html'
  const after = await run('uispace-css/scripts/same.mjs', ['check', 'skills-page'])
  s.close()
  rmSync(join(root, '.css-same/skills-page.json'), { force: true })
  return { why, still: still.out.trim(), after: after.out.trim() }
}

export const FRAMEWORKS = ['react', 'vue', 'svelte', 'solid', 'angular', 'web', 'solid-first', 'angular-first']
export async function port(list = FRAMEWORKS) {
  const dist = join(root, 'apps/playground/dist')
  if (!existsSync(join(dist, 'port.html'))) throw new Error('Build the playground first: pnpm build:playground')
  const s = await serve(dist)
  const checks = 'skills/uispace-port/references/checks-example.mjs'
  const r = await run('uispace-port/scripts/run.mjs', [join(root, checks), ...list.map((fw) => `${fw}=${s.at}/port.html?fw=${fw}`)])
  rmSync(join(root, '.port'), { recursive: true, force: true })
  s.close()
  const passed = Object.fromEntries([...r.out.matchAll(/^([\w-]+)\s+(\d+) of (\d+)(.*)$/gm)].map(([, fw, n, , rest]) => [fw, { passed: Number(n), same: !/DIFFERENT/.test(rest) }]))
  const names = (await import(join(root, checks))).default.map(([name]) => name)
  const failed = Object.fromEntries(list.map((fw) => [fw, names.filter((n) => new RegExp(`^${fw}\\s[\\s\\S]*?(?=^\\S|(?![\\s\\S]))`, 'm').exec(r.out)?.[0].includes(`✗ ${n}:`))]))
  return { checks: names, passed, failed, text: r.out }
}

if (process.argv[1] === import.meta.filename) {
  const only = process.argv[2], data = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {}
  if (only !== 'port') data.css = await css()
  if (only !== 'css') { const { text, ...p } = await port(); data.port = p; console.log(text) }
  writeFileSync(file, JSON.stringify(data, null, 1) + '\n')
  if (data.css) console.log(data.css.still, '\n', data.css.after)
}
