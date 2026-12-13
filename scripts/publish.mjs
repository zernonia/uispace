// Publishes every public package whose version isn't on npm yet.
//   CI (release.yml): authenticates with npm trusted publishing (OIDC), no token anywhere.
//   Locally, once: `npm login`, then `pnpm publish:first` to create the packages so trusted publishing can be set up.
// Flags: --dry-run (pack and check, publish nothing), --tag <dist-tag> (default latest, or next for a pre-release).
import { execFileSync } from 'node:child_process'
import { mkdirSync, rmSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { packages } from './packages.mjs'

const args = process.argv.slice(2)
const dry = args.includes('--dry-run')
const root = resolve(import.meta.dirname, '..')
const out = join(root, '.release')
const run = (cmd, a, opts = {}) => execFileSync(cmd, a, { cwd: root, stdio: 'inherit', ...opts })

const onNpm = (name, version) => {
  try { return execFileSync('npm', ['view', `${name}@${version}`, 'version'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim() === version }
  catch { return false }
}

const versions = new Set(packages.map((p) => p.version))
if (versions.size > 1) throw new Error(`Packages are on different versions (${[...versions].join(', ')}); run \`pnpm release <version>\` to line them up`)

// Pre-releases (0.2.0-beta.1) go to `next` so `npm install @uispace/core` keeps getting the stable one.
const tag = args.includes('--tag') ? args[args.indexOf('--tag') + 1] : packages[0].version.includes('-') ? 'next' : 'latest'

rmSync(out, { recursive: true, force: true })
mkdirSync(out)
const todo = packages.filter((p) => {
  if (!onNpm(p.name, p.version)) return true
  console.log(`= ${p.name}@${p.version} is already on npm, skipping`)
  return false
})
if (!todo.length) { console.log('Nothing to publish.'); process.exit(0) }

for (const p of todo) {
  // pnpm pack swaps workspace:* for real versions; npm publishes the tarball (npm is what speaks OIDC).
  const file = execFileSync('pnpm', ['pack', '--pack-destination', out, '--json'], { cwd: join(root, p.dir), encoding: 'utf8' })
  const tarball = JSON.parse(file).filename
  const flags = ['publish', tarball, '--access', 'public', '--tag', tag]
  if (dry) flags.push('--dry-run')
  console.log(`\n→ ${p.name}@${p.version}${dry ? ' (dry run)' : ''}`)
  run('npm', flags)
}
console.log(`\n${dry ? 'Checked' : 'Published'} ${todo.length} package${todo.length === 1 ? '' : 's'}.`)
