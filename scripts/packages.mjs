// The packages that go to npm, in publish order (dependencies first). @uispace/pro is private and never listed.
import { readFileSync } from 'node:fs'

const ORDER = ['core', 'theme', 'scenes', 'maps', 'sound', 'web', 'react', 'vue', 'svelte', 'solid', 'angular']

export const REPO = 'zernonia/uispace'
export const WORKFLOW = 'release.yml'
export const ENVIRONMENT = 'npm'

export const packages = ORDER.map((dir) => {
  const json = JSON.parse(readFileSync(new URL(`../packages/${dir}/package.json`, import.meta.url)))
  if (json.private) throw new Error(`packages/${dir} is private but listed for publishing`)
  return { dir: `packages/${dir}`, name: json.name, version: json.version, json }
})
