// Registers new core files: the tsdown entry, the package export and (for UI components) the
// site's UI list. Idempotent.
//
//   node scripts/register.mjs components stat-card agenda
//   node scripts/register.mjs blocks events-list
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const [dir, ...slugs] = process.argv.slice(2)
if (!['components', 'blocks'].includes(dir) || !slugs.length) {
  console.error('usage: node scripts/register.mjs components|blocks <slug>…')
  process.exit(1)
}

const tsdown = join(root, 'packages/core/tsdown.config.ts')
let t = readFileSync(tsdown, 'utf8')
const pkgPath = join(root, 'packages/core/package.json')
const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'))
const catalogPath = join(root, 'apps/site/catalog.mjs')
let cat = readFileSync(catalogPath, 'utf8')

for (const slug of slugs) {
  const src = `src/${dir}/${slug}.ts`
  if (!existsSync(join(root, 'packages/core', src))) throw new Error(`missing packages/core/${src}`)
  // Entry: before the closing bracket of the entry list.
  if (!t.includes(`'${src}'`)) t = t.replace(/(entry: \[[^\]]*)\]/, `$1, '${src}']`)
  const key = dir === 'blocks' ? `./blocks/${slug}` : `./${slug}`
  pkg.exports[key] ??= { types: `./dist/${dir}/${slug}.d.ts`, import: `./dist/${dir}/${slug}.js` }
  if (dir === 'components' && !cat.match(new RegExp(`const UI = new Set\\(\\[[^\\]]*'${slug}'`))) cat = cat.replace(/(const UI = new Set\(\[[^\]]*)\]\)/, `$1, '${slug}'])`)
}
writeFileSync(tsdown, t)
writeFileSync(pkgPath, `${JSON.stringify(pkg, null, 2)}\n`)
writeFileSync(catalogPath, cat)
console.log(`registered ${slugs.length} ${dir}`)
