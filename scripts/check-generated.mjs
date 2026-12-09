// Strict-typechecks the generated React, Solid, Angular and Web Components files the way a
// user's app would see them: copied into the playground, resolving packages from there.
// (Vue and Svelte output is checked by their compilers when the playground builds.)
import { cpSync, rmSync, writeFileSync, readdirSync, existsSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { execFileSync } from 'node:child_process'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const pg = join(root, 'apps/playground')
const check = join(pg, '.check')
const types = (name) => {
  const dir = readdirSync(join(root, 'node_modules/.pnpm')).find((d) => d.startsWith(`@types+${name}@`))
  return dir && join(root, 'node_modules/.pnpm', dir, 'node_modules/@types', name)
}
const reactTypes = types('react')
const reactDomTypes = types('react-dom')

const configs = {
  react: { jsx: 'react-jsx', jsxImportSource: 'react', paths: { react: [reactTypes], 'react/*': [`${reactTypes}/*`], ...(reactDomTypes && { 'react-dom': [reactDomTypes] }) } },
  solid: { jsx: 'preserve', jsxImportSource: '@solidjs/web' },
  angular: { experimentalDecorators: true },
  web: {},
}

let failed = false
try {
  for (const [fw, options] of Object.entries(configs)) {
    for (const dir of ['registry/generated', 'registry/pro/generated']) {
      if (existsSync(join(root, dir, fw))) cpSync(join(root, dir, fw), join(check, fw), { recursive: true, filter: (f) => !f.endsWith('tsconfig.json') })
    }
    const tsconfig = join(pg, `tsconfig.check-${fw}.json`)
    writeFileSync(tsconfig, JSON.stringify({ extends: '../../tsconfig.base.json', compilerOptions: { ...options, strict: true }, include: [`.check/${fw}`] }))
    try {
      execFileSync(join(pg, 'node_modules/.bin/tsc'), ['-p', tsconfig], { cwd: pg, stdio: 'inherit' })
      console.log(`✓ ${fw}`)
    } catch {
      failed = true
      console.error(`✗ ${fw}`)
    } finally {
      rmSync(tsconfig)
    }
  }
} finally {
  rmSync(check, { recursive: true, force: true })
}

// Block and template cards on the site are screenshots: say which are missing (`pnpm shots`).
{
  const { buildCatalog } = await import('../apps/site/catalog.mjs')
  const missing = (await buildCatalog())
    .filter((e) => e.kind === 'block' || e.kind === 'template')
    .filter((e) => ['light', 'dark'].some((s) => !existsSync(join(root, 'apps/site/public/shots', `${e.slug}-${s}.webp`))))
    .map((e) => e.slug)
  if (missing.length) console.warn(`! No card image for ${missing.join(', ')}: run \`pnpm build:site && pnpm shots\`.`)
}
process.exit(failed ? 1 : 0)
