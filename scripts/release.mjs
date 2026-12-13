// pnpm release <version>   e.g. pnpm release 0.2.0  (or patch | minor | major)
// Sets every public package to the version, commits, tags v<version> and pushes.
// The tag starts .github/workflows/release.yml, which publishes to npm with trusted publishing.
// Flags: --no-push (commit and tag only).
import { execFileSync } from 'node:child_process'
import { writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { packages } from './packages.mjs'

const root = resolve(import.meta.dirname, '..')
const git = (...a) => execFileSync('git', a, { cwd: root, encoding: 'utf8' }).trim()
const [arg] = process.argv.slice(2).filter((a) => !a.startsWith('--'))
const push = !process.argv.includes('--no-push')

if (!arg) throw new Error('Usage: pnpm release <version | patch | minor | major>')
if (git('status', '--porcelain')) throw new Error('Commit or stash your changes first: the release commit should only bump versions')
if (git('branch', '--show-current') !== 'main') throw new Error('Release from main')

const current = packages[0].version
const bump = (v, part) => {
  const [a, b, c] = v.split('-')[0].split('.').map(Number)
  return part === 'major' ? `${a + 1}.0.0` : part === 'minor' ? `${a}.${b + 1}.0` : `${a}.${b}.${c + 1}`
}
const next = ['patch', 'minor', 'major'].includes(arg) ? bump(current, arg) : arg.replace(/^v/, '')
if (!/^\d+\.\d+\.\d+(-[0-9A-Za-z.-]+)?$/.test(next)) throw new Error(`Not a version: ${arg}`)
if (git('tag', '--list', `v${next}`)) throw new Error(`v${next} is already tagged`)

for (const p of packages) {
  p.json.version = next
  writeFileSync(resolve(root, p.dir, 'package.json'), JSON.stringify(p.json, null, 2) + '\n')
}
git('add', ...packages.map((p) => `${p.dir}/package.json`))
git('commit', '-m', `Release v${next}`)
git('tag', '-a', `v${next}`, '-m', `v${next}`)
console.log(`Tagged v${next} (was ${current}).`)
if (push) {
  git('push', 'origin', 'main', `v${next}`)
  console.log(`Pushed. Follow the publish at https://github.com/zernonia/uispace/actions/workflows/release.yml`)
} else console.log(`Push when ready: git push origin main v${next}`)
