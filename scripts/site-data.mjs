// Data for the docs pages, written to apps/site/data and committed (the site's build has no Git):
// - changelog.json, from Git: one entry per day, with that day's commits as notes (sorted into
//   New, Improved and Fixed) and the components whose specs first appeared that day;
// - springs.json, the theme's spring curves and durations, for the Themes page;
// - skill.json, the agent skill's text (skills/uispace/SKILL.md), for the Agent skill page.
// - lastmod.json, from Git: the day each component last changed, for the sitemap and
//   the pages' structured data.
// Run `pnpm site-data` after committing.
import './controllers.mjs'
import { execFileSync } from 'node:child_process'
import { writeFileSync, existsSync, readFileSync, readdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 })

// Commits that say nothing to someone using uispace.
const SKIP = [/^test:/i, /^remove scratch/i, /github actions|\bCI\b/i, /^wip\b/i, /^merge /i, /^chore/i]
// Commits only about the site's own plumbing or Pro stay, marked, so the page can leave Pro out.
const kindOf = (s) => (/^(fix|fixes)\b|\bfix(es|ed)?\b/i.test(s) && !/^add\b/i.test(s) ? 'fixed' : /^(add|open|launch|new)\b|\b\d+ (new|more)\b/i.test(s) ? 'new' : 'improved')

const SEP = '\u001f'
const log = git('log', '--reverse', `--format=%H${SEP}%ad${SEP}%s`, '--date=short', '--name-status', '--diff-filter=AMDR')
const days = new Map()
let cur = null
for (const line of log.split('\n')) {
  if (line.includes(SEP)) {
    const [hash, date, subject] = line.split(SEP)
    cur = { hash, date, subject, added: [] }
    if (SKIP.some((r) => r.test(subject))) cur.skip = true
    if (!days.has(date)) days.set(date, [])
    days.get(date).push(cur)
  } else if (cur && /^A\tregistry\/(pro\/)?([a-z0-9-]+)\/\2\.spec\.mjs$/.test(line)) {
    const [, pro, slug] = line.match(/^A\tregistry\/(pro\/)?([a-z0-9-]+)\/\2\.spec\.mjs$/)
    // Only components that still exist under that name.
    if (existsSync(join(root, 'registry', pro ? 'pro' : '', slug, `${slug}.spec.mjs`))) cur.added.push({ slug, pro: !!pro })
  }
}

const out = [...days.entries()]
  .sort(([a], [b]) => (a < b ? 1 : -1))
  .map(([date, commits]) => ({
    date,
    notes: commits
      .filter((c) => !c.skip)
      .reverse()
      .map((c) => ({ text: c.subject.replace(/\.$/, ''), kind: c.added.length ? 'new' : kindOf(c.subject), pro: /\bpro\b/i.test(c.subject) && !/\bproduct|prompt|progress/i.test(c.subject), commit: c.hash.slice(0, 7) })),
    added: commits.flatMap((c) => c.added),
  }))
  .filter((d) => d.notes.length || d.added.length)

// The files the Map and Scene functions pages both print and run.
const own = Object.fromEntries(['day-night', 'ripples', 'sunflower'].map((n) => [n, readFileSync(join(root, `apps/playground/src/own/${n}.ts`), 'utf8').trimEnd()]))
writeFileSync(join(root, 'apps/site/data/own.json'), JSON.stringify(own, null, 1) + '\n')

// The Forms page's examples: the files it runs (apps/playground/src/forms), printed as they look in
// a project, with the version of each form library they are run with.
const formsDir = join(root, 'apps/playground/src/forms')
const forms = Object.fromEntries(readdirSync(formsDir, { withFileTypes: true }).filter((d) => d.isDirectory() && d.name !== 'schemas').map((d) => [d.name, Object.fromEntries(readdirSync(join(formsDir, d.name)).map((f) => [
  f.replace(/^form-example--|\.\w+$/g, ''),
  readFileSync(join(formsDir, d.name, f), 'utf8').replace(/^\/\*\* @jsxImportSource \w+ \*\/\n/, '').replace(/@registry\/\w+\//g, './components/uispace/').trimEnd(),
]))]))
const installed = (name) => JSON.parse(readFileSync(join(root, 'apps/playground/node_modules', name, 'package.json'), 'utf8')).version
const formLibs = Object.fromEntries(['react-hook-form', '@tanstack/form-core', 'vee-validate', '@formisch/solid', '@angular/forms', 'formik', '@conform-to/react', '@vuelidate/core', '@regle/core', 'felte', '@ngx-formly/core', 'zod'].map((n) => [n, installed(n)]))
// The four schemas the Forms page shows, each with what it adds to an app (minified, gzipped).
const { build } = await import('esbuild'), { gzipSync } = await import('node:zlib')
const schemas = {}
for (const n of ['zod', 'valibot', 'arktype', 'yup']) {
  const file = join(formsDir, 'schemas', `${n}.ts`)
  const { outputFiles } = await build({ entryPoints: [file], bundle: true, minify: true, format: 'esm', write: false })
  schemas[n] = { code: readFileSync(file, 'utf8').trimEnd(), kb: +(gzipSync(outputFiles[0].contents).length / 1000).toFixed(1) }
}
writeFileSync(join(root, 'apps/site/data/forms.json'), JSON.stringify({ versions: formLibs, css: readFileSync(join(formsDir, 'signup.css'), 'utf8').trimEnd(), code: forms, schemas }, null, 1) + '\n')

// The guides' (apps/playground/src/guides): each one's file per framework, and the framework-free
// files they share.
const guidesDir = join(root, 'apps/playground/src/guides')
const readAll = (dir) => Object.fromEntries(readdirSync(dir).map((f) => [f, readFileSync(join(dir, f), 'utf8').replace(/^\/\*\* @jsxImportSource \w+ \*\/\n/, '').replace(/@registry\/\w+\//g, './components/uispace/').replace(/'\.\.\/shared\//g, "'./").trimEnd()]))
writeFileSync(join(root, 'apps/site/data/guides.json'), JSON.stringify({
  shared: readAll(join(guidesDir, 'shared')),
  code: Object.fromEntries(['react', 'vue', 'svelte', 'solid', 'angular', 'web'].map((fw) => [fw, Object.fromEntries(Object.entries(readAll(join(guidesDir, fw))).map(([f, text]) => [f.replace(/^guide--|\.\w+$/g, ''), text]))])),
}, null, 1) + '\n')

const file = join(root, 'apps/site/data/changelog.json')
writeFileSync(file, JSON.stringify(out, null, 1) + '\n')
console.log(`changelog: ${out.length} days, ${out.reduce((n, d) => n + d.notes.length, 0)} notes, ${out.reduce((n, d) => n + d.added.length, 0)} new components → ${file.replace(root + '/', '')}`)

// The springs, read from the theme's tokens: each one's linear() stops and its duration.
const tokens = readFileSync(join(root, 'packages/theme/src/tokens.css'), 'utf8')
const springs = ['snappy', 'bouncy', 'gentle'].map((name) => ({
  name,
  stops: tokens.match(new RegExp(`--us-spring-${name}: linear\\(([^)]*)\\)`))[1].split(',').map(Number),
  ms: Number(tokens.match(new RegExp(`--us-spring-${name}-duration: (?:calc\\()?(\\d+)ms`))[1]),
}))
writeFileSync(join(root, 'apps/site/data/springs.json'), JSON.stringify(springs) + '\n')
console.log(`springs: ${springs.map((s) => `${s.name} ${s.ms}ms`).join(', ')}`)

writeFileSync(join(root, 'apps/site/data/skill.json'), JSON.stringify({ text: readFileSync(join(root, 'skills/uispace/SKILL.md'), 'utf8') }) + '\n')
console.log('skill: skills/uispace/SKILL.md')

// ---------------------------------------------------------------- last changed
// The day each component (its spec, or its file in core) last changed.
// Generated files, pictures and the site's own data don't count: they change with everything.
{
  const out = {}
  const note = (slug, date) => { if (!out[slug] || date > out[slug]) out[slug] = date }
  let date = ''
  for (const line of git('log', `--format=${SEP}%ad`, '--date=short', '--name-only').split('\n')) {
    if (line.startsWith(SEP)) { date = line.slice(1); continue }
    let m
    if ((m = line.match(/^registry\/(?:pro\/)?([a-z0-9-]+)\/[^/]+\.spec\.mjs$/))) note(m[1], date)
    else if ((m = line.match(/^packages\/(?:core|pro|scenes)\/src\/(?:components\/|blocks\/)?([a-z0-9-]+)\.ts$/))) note(m[1], date)
  }
  const sorted = Object.fromEntries(Object.entries(out).sort(([a], [b]) => a.localeCompare(b)))
  writeFileSync(join(root, 'apps/site/data/lastmod.json'), `${JSON.stringify(sorted, null, 1)}\n`)
  console.log(`lastmod: ${Object.keys(sorted).length} entries`)
}
