// @ts-check
// What a project uses of uispace, read from its text: every word in the files that mention it, and
// in the controllers those files import from the installed packages (so a name always matches the
// version that is there). Files that have nothing to do with uispace are left out.
const fs = require('node:fs')
const path = require('node:path')
const { createRequire } = require('node:module')

const CODE = /\.(?:[cm]?[jt]sx?|vue|svelte|astro|html|mdx?)$/, STYLES = /\.(?:css|scss|sass|less)$/
const GLOB = '**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts,vue,svelte,astro,html,md,mdx}'
const SKIP = /^(?:node_modules|dist|build|out|coverage|public|\..+)$/
const ABOUT = /uispace|@ui-sdk\/|data-slot|data-us|dataset\.(?:slot|us)\b|<ui-|<us-|['"]us-[a-z]/
/** Libraries that draw their own markup: how their classes start. @type {[RegExp, string[]][]} */
const DRAWN = [[/maplibre/, ['maplibregl']], [/@tiptap\//, ['ProseMirror', 'tiptap']], [/pdfjs-dist/, ['textLayer', 'endOfContent', 'markedContent', 'annotationLayer', 'highlight', 'selected']]]

/** @typedef {{ words: string[], owners: string[], next: string[], about: boolean, played: string[] }} Read */
/** @type {Map<string, { stamp: string, read: Read }>} */
const cache = new Map()

/** @param {string} source */
const imports = (source) => [...source.matchAll(/(?:from|import)\s*\(?\s*["']([^"']+)["']/g)].map((m) => m[1])

/** @param {string} file @param {boolean} project @returns {Read} */
function readFile(file, project) {
  const { mtimeMs, size } = fs.statSync(file), stamp = `${mtimeMs}:${size}`
  const was = cache.get(file)
  if (was?.stamp === stamp) return was.read
  const source = fs.readFileSync(file, 'utf8')
  /** @type {Read} */
  const read = { words: [], owners: [], next: [], about: !project || ABOUT.test(source), played: [] }
  // One of UI SDK's: a primitive can be built from another (a date picker from the calendar), and
  // each file is named after its part.
  if (!project && /[\\/]@ui-sdk[\\/]/.test(file)) {
    read.owners = [path.basename(file).replace(/\..*$/, '')]
    read.next = imports(source).filter((id) => id.startsWith('.'))
  }
  else if (STYLES.test(file)) read.played = [...source.matchAll(/animation(?:-name)?\s*:([^;}]+)/g)].flatMap((m) => m[1].match(/[\w-]+/g) ?? [])
  else if (read.about) {
    read.words = [...new Set(source.match(/[A-Za-z_][\w-]*/g) ?? [])]
    const from = imports(source)
    for (const id of from) {
      const prim = /^@ui-sdk\/\w+\/([\w-]+)$/.exec(id)
      if (prim) { read.owners.push(prim[1]); read.next.push(id) }
      for (const [library, classes] of DRAWN) if (library.test(id)) read.owners.push(...classes)
    }
    // UI SDK's elements name their part themselves when they start: <ui-select-item> is a select-item.
    for (const [, part] of source.matchAll(/<\/?ui-([\w-]+)/g)) read.owners.push(part)
    // By name: `CalendarGrid` from UI SDK, and `createDock` from core's main entry.
    for (const [, names, id] of source.matchAll(/import\s+(?:type\s+)?\{([^}]*)\}\s*from\s*["'](@(?:ui-sdk\/\w+(?:\/[\w-]+)?|uispace\/\w+))["']/g)) {
      for (const n of names.split(',')) {
        const name = n.trim().replace(/^type\s+/, '').split(/\s/)[0]
        if (!name) continue
        if (id.startsWith('@ui-sdk/')) read.owners.push(kebab(name))
        else read.next.push(`${id}#${name}`)
      }
    }
    const named = new Set(read.next.map((n) => n.split('#')[0]))
    read.next.push(...from.filter((id) => (project ? id.startsWith('@uispace/') : id.startsWith('@uispace/') || id.startsWith('.')) && !named.has(id)))
    if (project && /@uispace\/|@ui-sdk\//.test(source)) read.owners.push(path.basename(file).replace(/\..*$/, ''))
  }
  cache.set(file, { stamp, read })
  return read
}
const kebab = (/** @type {string} */ s) => s.replace(/([a-z\d])([A-Z])/g, '$1-$2').toLowerCase()

/** @param {string} at @param {string[]} out */
function walk(at, out) {
  for (const e of fs.readdirSync(at, { withFileTypes: true })) {
    if (e.isDirectory()) { if (!SKIP.test(e.name)) walk(path.join(at, e.name), out) }
    else if (e.isFile() && (CODE.test(e.name) || STYLES.test(e.name)) && !e.name.endsWith('.d.ts')) out.push(path.join(at, e.name))
  }
}

/** A package's folder and its package.json, from where it is imported. @type {Map<string, { dir: string, json: any } | null>} */
const packages = new Map()
/** @param {string} name @param {string} from */
function findPackage(name, from) {
  const key = `${name}|${path.dirname(from)}`
  let p = packages.get(key)
  if (p !== undefined) return p
  p = null
  for (const at of [from, __filename]) {
    for (const base of createRequire(at).resolve.paths(name) ?? []) {
      const file = path.join(base, name, 'package.json')
      if (fs.existsSync(file)) { const real = fs.realpathSync(file); p = { dir: path.dirname(real), json: JSON.parse(fs.readFileSync(real, 'utf8')) }; break }
    }
    if (p) break
  }
  // Not found may be a package still being installed: look again next time.
  if (p) packages.set(key, p)
  return p
}
/** The file an import means, in the installed packages. @param {string} id @param {string} from @returns {string | null} */
function resolve(id, from) {
  if (id.startsWith('.')) {
    const base = path.resolve(path.dirname(from), id)
    return [base, `${base}.js`, path.join(base, 'index.js')].find((f) => fs.existsSync(f) && fs.statSync(f).isFile()) ?? null
  }
  const [bare, name] = id.split('#')
  const [, pkg, sub] = /** @type {RegExpExecArray} */ (/^(@(?:uispace|ui-sdk)\/[\w-]+)(?:\/(.+))?$/.exec(bare) ?? [])
  if (!pkg) return null
  const found = findPackage(pkg, from)
  const entry = found?.json.exports?.[sub ? `./${sub}` : '.']
  const target = typeof entry === 'string' ? entry : entry?.import ?? entry?.default
  if (!found || typeof target !== 'string' || !/\.m?js$/.test(target)) return null
  const file = path.join(found.dir, target)
  if (!fs.existsSync(file)) return null
  if (!name) return file
  // One name out of a main entry: the module it comes from, not everything there is.
  const source = fs.readFileSync(file, 'utf8')
  for (const [, names, at] of source.matchAll(/(?:import|export)\s*\{([^}]*)\}\s*from\s*["'](\.[^"']+)["']/g)) if (names.split(',').some((n) => n.trim().split(/\s+/).includes(name))) return resolve(at, file)
  return file
}

/** The nearest folder with a package.json. @param {string} file */
const projectOf = (file) => {
  for (let at = path.dirname(file); at !== path.dirname(at); at = path.dirname(at)) if (fs.existsSync(path.join(at, 'package.json'))) return at
  return null
}

const INSTALLED = /[\\/]node_modules[\\/]/
/** The packages a project depends on that are linked, not installed. @param {string} root */
const workspacePackages = (root) => {
  const file = path.join(root, 'package.json')
  if (!fs.existsSync(file)) return []
  /** @type {any} */
  let json
  try { json = JSON.parse(fs.readFileSync(file, 'utf8')) } catch { return [] }
  return Object.keys({ ...json.dependencies, ...json.devDependencies }).filter((name) => !name.startsWith('@uispace/')).flatMap((name) => {
    for (let at = root; ; at = path.dirname(at)) {
      const link = path.join(at, 'node_modules', name)
      if (fs.existsSync(link)) { const real = fs.realpathSync(link); return INSTALLED.test(real + path.sep) ? [] : [real] }
      if (at === path.dirname(at)) return []
    }
  })
}

/** @param {import('./index').Options} options @param {string} [from] The stylesheet being built. */
function scan(options, from) {
  const cwd = process.cwd()
  const roots = new Set([cwd])
  // The stylesheet may live in a shared package, with the components (a shadcn monorepo does this).
  // Turbopack gives its path from where the build runs.
  const sheet = from ? path.resolve(cwd, from.split('?')[0]) : null
  const near = sheet && fs.existsSync(sheet) && !INSTALLED.test(sheet) ? projectOf(sheet) : null
  if (near) roots.add(near)
  // Packages of the same workspace, which these depend on.
  for (const root of roots) for (const dir of workspacePackages(root)) roots.add(dir)
  // One inside another is read already.
  for (const r of roots) if ([...roots].some((o) => o !== r && r.startsWith(o + path.sep))) roots.delete(r)
  for (const c of options.content ?? []) roots.add(path.resolve(cwd, c.replace(/[\\/]?\*.*$/, '')))

  /** @type {string[]} */
  const files = []
  /** @type {{ type: string, file?: string, dir?: string, glob?: string }[]} */
  const messages = []
  for (const root of roots) {
    if (!fs.existsSync(root)) continue
    if (fs.statSync(root).isFile()) { files.push(root); messages.push({ type: 'dependency', file: root }); continue }
    walk(root, files)
    // Watched folder by folder: never node_modules or what a build writes.
    for (const e of fs.readdirSync(root, { withFileTypes: true })) {
      if (e.isDirectory() && !SKIP.test(e.name)) messages.push({ type: 'dir-dependency', dir: path.join(root, e.name), glob: GLOB })
      else if (e.isFile() && CODE.test(e.name) && !/\.config\./.test(e.name)) messages.push({ type: 'dependency', file: path.join(root, e.name) })
    }
  }

  const words = new Set(), owners = new Set(), played = new Set(), seen = new Set()
  /** @param {string} file @param {boolean} project */
  const add = (file, project) => {
    if (seen.has(file)) return
    seen.add(file)
    /** @type {Read} */
    let r
    try { r = readFile(file, project) } catch { return }
    r.played.forEach((w) => played.add(w))
    if (!r.about) return
    r.words.forEach((w) => words.add(w))
    r.owners.forEach((o) => owners.add(o))
    for (const id of r.next) { const f = resolve(id, file); if (f) add(f, false) }
  }
  for (const f of files) add(f, true)
  for (const name of options.safelist ?? []) {
    owners.add(name)
    for (const pkg of ['core', 'maps', 'scenes']) { const f = resolve(`@uispace/${pkg}/${name}`, path.join(cwd, 'package.json')); if (f) add(f, false) }
  }

  /** @type {Map<string, boolean>} */
  const known = new Map()
  const starts = [...owners]
  const has = (/** @type {string} */ name) => {
    let v = known.get(name)
    if (v === undefined) known.set(name, (v = words.has(name) || starts.some((o) => name === o || name.startsWith(`${o}-`))))
    return v
  }
  return { has, owners, played, messages, roots: [...roots] }
}

module.exports = { scan }
