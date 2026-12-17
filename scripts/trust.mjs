// One-time: lets .github/workflows/release.yml publish every package with npm trusted publishing.
// Needs npm 11.15+, 2FA on your npm account, and the packages to exist (run `pnpm publish:first` first).
// Approve the first request with 2FA and choose "skip 2FA for 5 minutes" so the rest go through.
// Flags: --dry-run, --only <name>[,<name>] (a new package: `pnpm trust --only @uispace/maps`).
import { execFileSync } from 'node:child_process'
import { ENVIRONMENT, REPO, WORKFLOW, packages } from './packages.mjs'

const dry = process.argv.includes('--dry-run')
const at = process.argv.indexOf('--only')
const only = at > -1 ? process.argv[at + 1].split(',') : null
const todo = only ? packages.filter((p) => only.includes(p.name)) : packages
if (!todo.length) throw new Error(`No package called ${only}`)
const [major, minor] = execFileSync('npm', ['--version'], { encoding: 'utf8' }).trim().split('.').map(Number)
if (major < 11 || (major === 11 && minor < 15)) throw new Error('npm trust needs npm 11.15 or later: npm install -g npm@latest')

for (const [i, p] of todo.entries()) {
  if (i) await new Promise((r) => setTimeout(r, 2000)) // npm asks for a pause between calls
  console.log(`\n→ ${p.name}: trust ${REPO} · ${WORKFLOW} · environment ${ENVIRONMENT}`)
  execFileSync('npm', ['trust', 'github', p.name, '--file', WORKFLOW, '--repo', REPO, '--env', ENVIRONMENT, '--allow-publish', '--yes', ...(dry ? ['--dry-run'] : [])], { stdio: 'inherit' })
}
console.log('\nDone. Releases now come from GitHub only: `pnpm release <version>`.')
