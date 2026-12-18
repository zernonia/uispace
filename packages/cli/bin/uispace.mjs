#!/usr/bin/env node
// @uispace/cli, early placeholder. One CLI for every framework is on its way; until then this
// reads your package.json and prints the command that adds a uispace component in your project.
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const [cmd, ...names] = process.argv.slice(2)
const pkgFile = join(process.cwd(), 'package.json')
const pkg = existsSync(pkgFile) ? JSON.parse(readFileSync(pkgFile, 'utf8')) : {}
const deps = { ...pkg.dependencies, ...pkg.devDependencies }
const fw = deps['@angular/core'] ? 'Angular' : deps['solid-js'] ? 'Solid' : deps.svelte ? 'Svelte' : deps.vue ? 'Vue' : deps.react ? 'React' : undefined
const list = names.length ? names : ['<component>']

const how = {
  React: list.map((n) => `npx shadcn@latest add @uispace/${n}`),
  Vue: list.map((n) => `npx shadcn-vue@latest add @uispace/${n}`),
  Svelte: list.map((n) => `npx shadcn-svelte@latest add https://uispace.dev/r/shadcn-svelte/${n}.json`),
}

console.log(`uispace ${cmd === 'add' ? 'add' : ''}`.trim())
console.log('One CLI for every framework is on its way. For now:\n')
if (fw && how[fw]) {
  console.log(`  ${fw} project. Add components with:\n`)
  for (const line of how[fw]) console.log(`    ${line}`)
} else if (fw) {
  console.log(`  ${fw} project. Copy the component from its page on uispace.dev (Installation).`)
} else {
  console.log('  No framework found in package.json. Installation for each framework: https://uispace.dev/installation/')
}
console.log('\n  Getting started: https://uispace.dev/getting-started/')
